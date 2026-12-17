# -*- coding: utf-8 -*-
"""
11 cung — parity lớp then với Mệnh.
Nguồn chính: VTL Thập nhị cung (Có sao + phú nôm) đã clean.
Nguồn phụ: QNB (regex linh hoạt trên PDF text, không collapse thô).
"""
from __future__ import annotations

from pathlib import Path
import json
import re
from collections import defaultdict
ROOT = Path(r"D:\Tuvi")
SRC = ROOT / "docs" / "_cung-sources"
OUT = ROOT / "knowledge" / "cung-vtl-synth-rules.js"

PALACES = [
    "THIÊN DI", "QUAN LỘC", "TÀI BẠCH", "PHU THÊ", "PHÚC ĐỨC",
    "PHỤ MẪU", "NÔ BỘC", "ĐIỀN TRẠCH", "TẬT ÁCH", "HUYNH ĐỆ", "TỬ TỨC",
]
CODE = {
    "THIÊN DI": "TD", "QUAN LỘC": "QL", "TÀI BẠCH": "TB", "PHU THÊ": "PT",
    "PHÚC ĐỨC": "PD", "PHỤ MẪU": "PM", "NÔ BỘC": "NB", "ĐIỀN TRẠCH": "DT",
    "TẬT ÁCH": "TA", "HUYNH ĐỆ": "HD", "TỬ TỨC": "TT",
}
MEANING = {
    "THIÊN DI": "xuất ngoại, giao tế và môi trường ngoài nhà",
    "QUAN LỘC": "công danh, chức vị, đường sự nghiệp",
    "TÀI BẠCH": "tiền bạc, của cải, cách tạo/giữ tài",
    "PHU THÊ": "hôn nhân, vợ chồng, duyên đôi",
    "PHÚC ĐỨC": "phúc thọ, hưởng thụ, nền âm đức",
    "PHỤ MẪU": "cha mẹ, ân dưỡng và hình khắc phụ mẫu",
    "NÔ BỘC": "bạn bè, thuộc hạ, người đi cùng",
    "ĐIỀN TRẠCH": "nhà cửa, đất đai, cơ nghiệp",
    "TẬT ÁCH": "bệnh tật, tai nạn, chỗ yếu thân",
    "HUYNH ĐỆ": "anh chị em ruột thịt và bằng hữu thân",
    "TỬ TỨC": "con cái, dòng dõi",
}

STAR_NAMES = sorted({
    "Tử Vi", "Thiên Cơ", "Thái Dương", "Vũ Khúc", "Thiên Đồng", "Liêm Trinh",
    "Thiên Phủ", "Thái Âm", "Tham Lang", "Cự Môn", "Thiên Tướng", "Thiên Lương",
    "Thất Sát", "Phá Quân", "Văn Xương", "Văn Khúc", "Tả Phụ", "Tả Phù", "Hữu Bật",
    "Thiên Khôi", "Thiên Việt", "Lộc Tồn", "Kình Dương", "Đà La", "Hỏa Tinh",
    "Linh Tinh", "Hóa Lộc", "Hóa Quyền", "Hóa Khoa", "Hóa Kỵ", "Địa Không",
    "Địa Kiếp", "Thiên Mã", "Hồng Loan", "Đào Hoa", "Hoa Cái",
}, key=len, reverse=True)

ALIAS = {"Tả Phụ": "Tả Phù"}

OCR = [
    ("chæ", "chỉ"), ("vối", "với"), ("bò ", "bị "), ("Bò ", "Bị "),
    ("thò ", "thị "), ("mối ", "mới "), ("tónh", "tĩnh"), ("trộ", "trợ"),
    ("lốn", "lớn"), ("sộ", "sợ"), ("đồi ", "đời "), ("Aâm", "Âm"),
    ("Hoả", "Hỏa"), ("Hoá", "Hóa"), ("Kò", "Kỵ"), ("đòa", "địa"),
    ("quí", "quý"), ("toạ", "tọa"), ("tọai", "toại"), ("ngọai", "ngoại"),
    ("phù trộ", "phù trợ"), ("liều lónh", "liều lĩnh"), ("dòp ", "dịp "),
    ("lao bát", "lao bác"), ("cô đồ", "cơ đồ"), ("ổ nhà", "ở nhà"),
    ("ổ bên", "ở bên"), ("Ổ hãm", "Ở hãm"), ("kò ", "kỵ "),
    ("Hæ", "Hổ"), ("qúi", "quý"), ("chôi bồi", "chơi bời"),
    ("thuỷ", "thủy"), ("chằng", "chằng"),
    ("tối kò", "tối kỵ"), ("vộ ", "vợ "), ("vộ,", "vợ,"),
    ("đôn thủ", "đơn thủ"), ("hôi lệch", "hơi lệch"),
    ("bệnh tró", "bệnh trĩ"), ("Dương Hà", "Dương Đà"),
]


def clean(s: str) -> str:
    s = re.sub(r"\s+", " ", s).strip()
    for a, b in OCR:
        s = s.replace(a, b)
    return s


def page_from(text: str, default="?/170") -> str:
    m = re.search(r"\[\[PAGE:(\d+)\]\]", text)
    return f"{m.group(1)}/170" if m else default


def severity_of(s: str) -> str:
    low = s.lower()
    if any(k in low for k in [
        "hãm", "khắc", "phá", "yểu", "hung", "tai", "bệnh", "bại", "cô độc",
        "bần", "khổ", "bất an", "chết", "tàn", "thua", "bôn", "thị phi",
        "họa", "lênh đênh", "oán", "ly ", "tật",
    ]):
        return "hung"
    if any(k in low for k in [
        "tốt", "phú", "quý", "phát", "an ", "thọ", "cát", "đắc", "vinh",
        "hiển", "phúc", "toại", "giàu", "nâng",
    ]):
        return "info"
    return "ref"


def make(rid, pages, text, severity="info", source="VTL", requireHam=False, **when):
    w = {}
    for k, v in when.items():
        if v is None or v is False:
            continue
        w["requireAllGroups" if k == "allGroups" else k] = v
    return {
        "id": rid, "pages": pages, "source": source, "when": w,
        "requireHam": requireHam, "severity": severity, "text": clean(text),
    }


def shared(palace: str, code: str, pages: str):
    m = MEANING[palace]
    R = []
    R.append(make(f"{code}-BASE-01", pages,
        f"Luận {palace}: xem chính tinh thủ cung và đắc/hãm trước, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ {m}.",
        "ref"))
    R.append(make(f"{code}-TPTC-01", pages,
        f"Sao thủ phải ở {palace}; sao hội/củng/chiếu được xét trên cả tam phương tứ chính của cung này — không kết từ một ô đơn lẻ.",
        "ref"))
    R.append(make(f"{code}-TPTC-02", pages,
        f"Tam phương có nhiều cát (Tả/Hữu, Khôi/Việt, Khoa–Quyền–Lộc, Xương Khúc) củng {palace}: cục liên quan {m} được nâng rõ.",
        "info",
        allGroups=[
            ["Tử Vi", "Thiên Phủ", "Thái Dương", "Thái Âm", "Thiên Cơ", "Thiên Đồng", "Thiên Lương", "Thiên Tướng", "Vũ Khúc", "Tham Lang", "Cự Môn", "Liêm Trinh", "Thất Sát", "Phá Quân"],
            ["Tả Phù", "Hữu Bật", "Thiên Khôi", "Thiên Việt", "Hóa Khoa", "Hóa Quyền", "Hóa Lộc", "Văn Xương", "Văn Khúc"],
        ]))
    R.append(make(f"{code}-TPTC-03", pages,
        f"Sát tinh ở tam hợp/đối cung chiếu về {palace} (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ): kể như cung bị xung phá trên {m}.",
        "hung",
        allGroups=[
            ["Tử Vi", "Thiên Phủ", "Thái Dương", "Thái Âm", "Thiên Cơ", "Thiên Đồng", "Thiên Lương", "Thiên Tướng", "Vũ Khúc", "Tham Lang", "Cự Môn", "Liêm Trinh", "Thất Sát", "Phá Quân"],
            ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp", "Hóa Kỵ"],
        ]))
    R.append(make(f"{code}-DH-01", pages,
        f"Chính tinh thủ {palace} miếu/vượng: lực thuận mở cho {m}; vẫn phải xem Tuần/Triệt và sát giáp/chiếu.",
        "info", requireMieuVuong=True))
    R.append(make(f"{code}-DH-02", pages,
        f"Chính tinh thủ {palace} hãm/bình: mặt khó lộ trước trên {m}; cần cát cứu mới nói gỡ, không kết phúc từ tên sao suông.",
        "hung", requireHam=True))
    R.append(make(f"{code}-VOID-01", pages,
        f"{palace} đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then.",
        "hung", anyVoidOnMenh=True))
    R.append(make(f"{code}-VOID-02", pages,
        f"{palace} tọa Không Vong mà thiếu cát tụ: {m} dễ lận đận/đứt đoạn; thêm sát thì khó thành.",
        "hung", anyVoidOnMenh=True))
    R.append(make(f"{code}-VOID-TUAN", pages,
        f"{palace} đúng cung Tuần Trung Không Vong: ưu tiên xét cát còn lực hay không trước khi kết phúc về {m}.",
        "ref", tuanOnMenh=True))
    R.append(make(f"{code}-VOID-TRIET", pages,
        f"{palace} đúng cung Triệt Lộ Không Vong: đường liên quan {m} dễ bị cắt ngang; cần cát cứu mới nói gỡ.",
        "ref", trietOnMenh=True))
    R.append(make(f"{code}-VTS-01", pages,
        f"{palace} an Tràng Sinh/Đế Vượng: khí cường trên {m} nếu không lạc Không Vong.",
        "info", trangSinh=["Tràng Sinh", "Đế Vượng"]))
    R.append(make(f"{code}-VTS-02", pages,
        f"{palace} an Quan Đới/Lâm Quan: khí trưởng thành — cửa {m} dễ mở hơn suy tuyệt nếu có chính tinh và cát chứng.",
        "info", trangSinh=["Quan Đới", "Lâm Quan"]))
    R.append(make(f"{code}-VTS-03", pages,
        f"{palace} an Mộc Dục/Suy: gần bại địa — {m} dễ hoa sớm tàn nếu thiếu chế hóa.",
        "hung", trangSinh=["Mộc Dục", "Suy"]))
    R.append(make(f"{code}-VTS-04", pages,
        f"{palace} an Bệnh/Tử/Mộ/Tuyệt: hình sát bại tuyệt — hung trên {m} nếu thiếu cát miếu.",
        "hung", trangSinh=["Bệnh", "Tử", "Mộ", "Tuyệt"]))
    R.append(make(f"{code}-VTS-05", pages,
        f"{palace} an Thai/Dưỡng: khí đầu thai còn non trên {m}; cần cát nâng mới nói đắc thế.",
        "ref", trangSinh=["Thai", "Dưỡng"]))
    R.append(make(f"{code}-GIAP-01", pages,
        f"Tả–Hữu giáp {palace}: quý cách — hai bên kẹp nâng {m}.",
        "info", giapSplitPairs=[["Tả Phù"], ["Hữu Bật"]]))
    R.append(make(f"{code}-GIAP-02", pages,
        f"Khôi–Việt giáp {palace}: kỳ cách — danh/đà nâng liên quan {m}.",
        "info", giapSplitPairs=[["Thiên Khôi"], ["Thiên Việt"]]))
    R.append(make(f"{code}-GIAP-03", pages,
        f"Xương–Khúc giáp {palace}: văn khí/tên tuổi được nâng trên khung {m}.",
        "info", giapSplitPairs=[["Văn Xương"], ["Văn Khúc"]]))
    R.append(make(f"{code}-GIAP-04", pages,
        f"Nhật–Nguyệt giáp {palace}: quý/phú then cho {m} nếu không bị sát phá kèm.",
        "info", giapSplitPairs=[["Thái Dương"], ["Thái Âm"]]))
    R.append(make(f"{code}-GIAP-05", pages,
        f"Tử–Phủ giáp {palace}: quý cách — khí đế phủ kẹp ngoài ô {palace}.",
        "info", giapSplitPairs=[["Tử Vi"], ["Thiên Phủ"]]))
    R.append(make(f"{code}-GIAP-06", pages,
        f"Kiếp–Không giáp {palace}: bại cục — cô độc/hao tổn đụng {m}.",
        "hung", giapSplitPairs=[["Địa Kiếp"], ["Địa Không"]]))
    R.append(make(f"{code}-GIAP-07", pages,
        f"Hỏa–Linh giáp {palace}: bại cục — lửa kẹp ngoài, {m} dễ đứt đoạn.",
        "hung", giapSplitPairs=[["Hỏa Tinh"], ["Linh Tinh"]]))
    R.append(make(f"{code}-GIAP-08", pages,
        f"Kình–Đà giáp mà {palace} có Hóa Kỵ: bại cục — sát ngoài + kỵ trong, không nói nhẹ.",
        "hung", giapSplitPairs=[["Kình Dương"], ["Đà La"]], anyStars=["Hóa Kỵ"]))
    R.append(make(f"{code}-VCD-01", pages,
        f"{palace} vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ.",
        "ref", voChinhDieu=True))
    R.append(make(f"{code}-VCD-02", pages,
        f"{palace} vô chính lại đóng Tuần/Triệt: trống chồng án ngữ — càng phải nhìn cát cứu từ TPTC trên {m}.",
        "hung", voChinhDieu=True, anyVoidOnMenh=True))
    R.append(make(f"{code}-THAN-01", pages,
        f"Thân đóng tại {palace}: dụng gắn vào {m} — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống.",
        "ref", thanDong=True))
    R.append(make(f"{code}-THAN-02", pages,
        f"Thân tại {palace} mà vướng Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ: xấu trên {m} bị nhân rõ — không nói giảm.",
        "hung", thanDong=True,
        anyStars=["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp", "Hóa Kỵ"]))
    # Nam/nữ — lớp khung (VTL: đàn ông xem Tài–Quan–Di; đàn bà xem Phu–Phúc–Tử)
    R.append(make(f"{code}-GD-BASE-M", pages,
        f"Nam mệnh luận {palace}: sau Thân/Mệnh phải đối chiếu Tài–Quan–Di; cung này chủ {m} — không đọc giống nữ.",
        "ref", gender="Nam"))
    R.append(make(f"{code}-GD-BASE-F", pages,
        f"Nữ mệnh luận {palace}: ngoài Thân/Mệnh phải coi Phu–Phúc–Tử là cường cung then; cung này chủ {m} — không đọc giống nam.",
        "ref", gender="Nữ"))
    return R


def rewrite_star_body(palace: str, star: str, body: str) -> str:
    body = clean(body)
    # drop leading star name repeats
    if body.startswith(star):
        body = body[len(star):].lstrip(" ,;")
    body = re.sub(r"^(ở|tại|thủ)\s+", "", body, flags=re.I)
    if len(body) > 280:
        body = body[:277].rstrip(" ;,.") + "…"
    return f"{star} thủ {palace}: {body}"


def extract_co_sao(palace: str, raw: str, code: str):
    rules = []
    # reunite wrapped lines for splitting
    blob = raw.replace("\n", " ")
    blob = re.sub(r"\s+", " ", blob)
    chunks = re.split(r"(?=Có sao )", blob)
    seen = set()
    n = 0
    page = page_from(raw, "77/170")
    for ch in chunks:
        ch = clean(ch)
        if not ch.startswith("Có sao "):
            continue
        ch = re.split(r"Phú đoán|Xin lược|TAM |TỨ |NGŨ |LỤC |THẤT |BÁT |CỬU |THẬP |NHÒ |NHỊ ", ch)[0]
        ch = clean(ch)
        rest = ch[len("Có sao "):]
        star = None
        for sn in STAR_NAMES:
            if rest.startswith(sn):
                star = ALIAS.get(sn, sn)
                break
        if not star or star in seen:
            continue
        seen.add(star)
        n += 1
        body = rewrite_star_body(palace, star, rest)
        rules.append(make(f"{code}-ST-{n:02d}", page, body, severity_of(body), anyStars=[star]))
        if re.search(r"(Dương Đà|Kình|Hỏa Linh|Linh Hỏa|Không Kiếp|Kiếp Không|Hóa Kỵ|Tứ Sát)", ch):
            rules.append(make(
                f"{code}-ST-{n:02d}S", page,
                f"{star} ở {palace} mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: chiều bất lợi trên {MEANING[palace]} — giữ đúng mức sách, không nói giảm.",
                "hung",
                allGroups=[[star], ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp", "Hóa Kỵ"]],
            ))
        # miếu / hãm — tách rule hãm thật (requireHam) như Mệnh
        if re.search(r"hãm địa|ổ hãm|ở hãm|hãm đòa", ch):
            ham_bit = ""
            m_ham = re.search(
                r"(?:hãm địa|ổ hãm|ở hãm|hãm đòa)([^。.;]{0,90})",
                ch, flags=re.I,
            )
            if m_ham:
                ham_bit = clean(m_ham.group(0))
            rules.append(make(
                f"{code}-ST-{n:02d}HM", page,
                f"{star} thủ {palace} hãm địa: {ham_bit or 'mặt khó lộ trước'} — trên {MEANING[palace]} không kết phúc từ tên sao suông.",
                "hung", requireHam=True, anyStars=[star],
            ))
        if re.search(r"nhập miếu|miếu vượng|miếu địa", ch):
            rules.append(make(
                f"{code}-ST-{n:02d}MV", page,
                f"{star} thủ {palace} miếu/vượng: lực thuận mở trên {MEANING[palace]}; vẫn phải xem Tuần/Triệt và sát giáp/chiếu.",
                "info", requireMieuVuong=True, anyStars=[star],
            ))
        # tách câu nữ/nam trong đoạn Có sao
        if re.search(r"Nữ [Mm]ệnh|đàn bà|nữ khắc|nữ nhân", ch):
            nf = re.search(
                r"((?:Nữ [Mm]ệnh|đàn bà|nữ khắc|nữ nhân)[^。.;,]{0,80})",
                ch,
            )
            if nf:
                rules.append(make(
                    f"{code}-ST-{n:02d}F", page,
                    f"{star} thủ {palace} — nữ: {clean(nf.group(1))}",
                    severity_of(nf.group(1)), gender="Nữ", anyStars=[star],
                ))
        if re.search(r"nam khắc|đàn ông|Nam [Mm]ệnh", ch):
            nm = re.search(
                r"((?:nam khắc|đàn ông|Nam [Mm]ệnh)[^。.;,]{0,80})",
                ch,
            )
            if nm:
                bit = clean(nm.group(1))
                # tránh dính cụm nữ vào rule nam
                bit = re.split(r"(?:,?\s*nữ )", bit, maxsplit=1)[0].strip(" ,;")
                rules.append(make(
                    f"{code}-ST-{n:02d}M", page,
                    f"{star} thủ {palace} — nam: {bit}",
                    severity_of(bit), gender="Nam", anyStars=[star],
                ))
    return rules


def extract_phu(palace: str, raw: str, code: str, limit=16):
    rules = []
    page = page_from(raw, "?/170")
    # Format A: "- text" on same line; Format B: "-" alone then verse lines
    couplets = []
    raw_lines = [ln.rstrip() for ln in raw.splitlines()]
    idx = 0
    while idx < len(raw_lines):
        ln = raw_lines[idx].strip()
        if re.match(r"^(?:[a-z]\))$", ln):
            idx += 1
            continue
        m_same = re.match(r"^(?:[a-z]\)|[-–])\s+(.+\S)\s*$", ln)
        if m_same:
            a = clean(m_same.group(1))
            b = ""
            if idx + 1 < len(raw_lines):
                nxt = raw_lines[idx + 1].strip()
                if nxt and not re.match(r"^(?:[a-z]\)|[-–]|\[\[PAGE|Có sao|Phú|Xin)", nxt):
                    b = clean(nxt)
                    idx += 1
            if len(a) >= 8:
                couplets.append((a, b))
            idx += 1
            continue
        if re.match(r"^[-–]$", ln):
            # next non-empty lines form couplet
            block = []
            j = idx + 1
            while j < len(raw_lines) and len(block) < 2:
                nxt = raw_lines[j].strip()
                if not nxt:
                    j += 1
                    continue
                if re.match(r"^(?:[-–]|\[\[PAGE|Có sao|Phú|Xin)", nxt):
                    break
                block.append(clean(nxt))
                j += 1
            if block:
                a = block[0]
                b = block[1] if len(block) > 1 else ""
                if len(a) >= 8:
                    couplets.append((a, b))
            idx = j
            continue
        idx += 1

    mapping = [
        ("Kiếp", "Địa Kiếp"), ("Không", "Địa Không"),
        ("Phá Quân", "Phá Quân"), ("Phá ", "Phá Quân"), ("Hình", "Thiên Hình"),
        ("Tả", "Tả Phù"), ("Hữu", "Hữu Bật"),
        ("Tử Vi", "Tử Vi"), ("Thiên Phủ", "Thiên Phủ"), ("Tử Phủ", "Tử Vi"),
        ("Hóa Kỵ", "Hóa Kỵ"), ("Đào Hoa", "Đào Hoa"),
        ("Hồng", "Hồng Loan"), ("Khôi", "Thiên Khôi"),
        ("Việt", "Thiên Việt"), ("Kình", "Kình Dương"),
        ("Đà", "Đà La"), ("Hỏa", "Hỏa Tinh"), ("Linh", "Linh Tinh"),
        ("Thất Sát", "Thất Sát"), ("Tang Môn", "Tang Môn"),
        ("Cô Thần", "Cô Thần"), ("Quả Tú", "Quả Tú"),
        ("Văn Xương", "Văn Xương"), ("Văn Khúc", "Văn Khúc"),
        ("Khúc", "Văn Khúc"), ("Xương", "Văn Xương"),
    ]

    for a, b in couplets[:limit]:
        couplet = f"{a} / {b}" if b else a
        kw = {}
        star_hits = []
        for needle, star in mapping:
            if needle in couplet:
                star_hits.append(star)
        seen = []
        for s in star_hits:
            if s not in seen:
                seen.append(s)
        if seen:
            kw["anyStars"] = seen[:3]
        # void markers
        if "Tuần" in couplet or "Triệt" in couplet:
            kw["anyVoidOnMenh"] = True
        rules.append(make(
            f"{code}-PHU-{len(rules)+1:02d}",
            page,
            f"Phú nôm {palace}: {couplet}"[:260],
            severity_of(couplet),
            **kw,
        ))
    return rules


# Gender then — viết tay theo VTL (Phu/Phúc/Tử/Tật + khung nam–nữ).
GENDER_CURATED = {
    "PHU THÊ": [
        ("82/170", "info", "Nữ", ["Thiên Cơ"], None,
         "Nữ mệnh Thiên Cơ thủ Phu Thê: nên lấy chồng đứng tuổi — ngược nam nên lấy vợ ít tuổi."),
        ("82/170", "info", "Nữ", ["Thiên Tướng"], None,
         "Nữ mệnh Thiên Tướng thủ Phu Thê: nên lấy chồng nhiều tuổi; cùng Tử Vi vợ chồng giai lão nếu không sát."),
        ("83/170", "hung", "Nam", ["Phá Quân"], None,
         "Nam mệnh Phá Quân thủ Phu Thê: khắc thê — lấy nữa cũng ly dò; cùng Vũ càng khắc."),
        ("83/170", "hung", "Nữ", ["Phá Quân"], None,
         "Nữ mệnh Phá Quân thủ Phu Thê: khắc phu — lấy nữa cũng ly dò; cùng Vũ càng khắc."),
        ("82/170", "hung", "Nam", ["Liêm Trinh"], None,
         "Nam mệnh Liêm Trinh thủ Phu Thê: ba lần lấy vợ; cùng Tham càng khắc thê; cùng Thất hình thê."),
        ("82/170", "info", "Nữ", None, None,
         "Nữ mệnh: Phu Thê là cường cung then — Mệnh quý mà Phu xấu thì duyên khó trọn, không tô nhẹ."),
        ("82/170", "hung", "Nữ", ["Thiên Riêu"], None,
         "Nữ: Thiên Riêu bất chính ở khung Phu Thê — duyên dễ lệch lễ; Liêm Trinh viễn phối càng nặng."),
        ("83/170", "info", "Nam", ["Văn Khúc", "Văn Xương"], None,
         "Nam: Văn Khúc thêm Văn Xương ở Phu Thê — đa thê còn lắm thiếp (theo phú VTL)."),
    ],
    "PHÚC ĐỨC": [
        ("84/170", "hung", "Nữ", ["Thất Sát"], None,
         "Nữ mệnh Thất Sát đơn thủ Phúc Đức: VTL nói sẽ làm nô tỳ hay kỹ nữ — không nói giảm."),
        ("84/170", "info", "Nữ", None, None,
         "Nữ mệnh: Phúc Đức là cường cung then cùng Phu–Tử; Phúc xấu thì hưởng thụ/âm đức mỏng."),
        ("84/170", "ref", "Nam", None, None,
         "Nam mệnh luận Phúc Đức: phúc thọ gắn công danh–tài; không đọc như nữ (Phu–Phúc–Tử)."),
    ],
    "TỬ TỨC": [
        ("93/170", "info", "Nữ", None, None,
         "Nữ mệnh: Tử Tức là cường cung then — xấu thì Mệnh quý cũng khó nói phúc dòng dõi trọn."),
        ("93/170", "hung", "Nữ", None, [["Địa Không"], ["Địa Kiếp"]],
         "Nữ: Tử cung Kiếp–Không — nuôi con chẳng mát, đã ba bốn lần (phú VTL)."),
        ("93/170", "hung", "Nữ", ["Thiên Hình"], None,
         "Nữ: Thiên Hình/Sát Hổ ở Tử cung — đến già chẳng thấy tay bồng tay mang."),
        ("93/170", "info", "Nam", None, None,
         "Nam mệnh luận Tử Tức: xem dòng dõi sau Tài–Quan; không lấy Phu–Phúc làm then như nữ."),
        ("93/170", "ref", "Nữ", None, [["Thai"], ["Tả Phù", "Hữu Bật"]],
         "Nữ: Thai cùng Tả Hữu hội Tử — sinh con có kẻ bên dòng tiểu tinh (vợ lẽ)."),
    ],
    "TẬT ÁCH": [
        ("90/170", "hung", "Nữ", ["Thái Âm"], None,
         "Nữ mệnh Thái Âm hãm ở Tật Ách: VTL nói tàn tật; vượng địa mới mạnh khỏe vô tật."),
        ("90/170", "ref", "Nam", None, None,
         "Nam mệnh luận Tật Ách: đối chiếu Mệnh đắc/hãm + Tứ Sát trước khi kết bệnh/tai."),
        ("90/170", "hung", "Nữ", None, None,
         "Nữ mệnh Tật Ách nặng sát/hãm: hình thể/thai sản dễ bị khắc hơn nam trên cùng cục — không tô nhẹ."),
    ],
    "QUAN LỘC": [
        ("274/463", "ref", "Nam", None, None,
         "Nam mệnh: sau Thân/Mệnh phải xem Tài–Quan–Di; Quan miếu vượng mới nói danh bền."),
        ("274/463", "ref", "Nữ", None, None,
         "Nữ mệnh luận Quan Lộc: danh/sự vẫn xem, nhưng ưu tiên Phu–Phúc–Tử trước khi kết quý."),
    ],
    "TÀI BẠCH": [
        ("274/463", "ref", "Nam", None, None,
         "Nam mệnh: Tài Bạch thuộc ba cường cung cùng Quan–Di — Tài miếu mới nói của bền."),
        ("274/463", "ref", "Nữ", None, None,
         "Nữ mệnh luận Tài: của cải vẫn xét, nhưng không lấy Tài–Quan–Di làm then như nam."),
    ],
    "THIÊN DI": [
        ("274/463", "ref", "Nam", None, None,
         "Nam mệnh: Thiên Di thuộc Tài–Quan–Di — xuất ngoại/giao tế then cho cục đời."),
        ("274/463", "ref", "Nữ", None, None,
         "Nữ mệnh luận Thiên Di: vẫn xem xuất ngoại, nhưng cường cung then vẫn là Phu–Phúc–Tử."),
    ],
    "PHỤ MẪU": [
        ("77/170", "ref", "Nam", None, None,
         "Nam mệnh luận Phụ Mẫu: hình khắc/ân dưỡng cha mẹ gắn tổ nghiệp — đối chiếu Điền/Tài."),
        ("77/170", "ref", "Nữ", None, None,
         "Nữ mệnh luận Phụ Mẫu: vẫn xem ân dưỡng; không lấy Phụ làm cường cung then như Phu–Phúc–Tử."),
    ],
    "NÔ BỘC": [
        ("77/170", "ref", "Nam", None, None,
         "Nam mệnh luận Nô Bộc: thuộc hạ/bạn đi cùng gắn Quan–Tài khi xuất ngoại."),
        ("77/170", "ref", "Nữ", None, None,
         "Nữ mệnh luận Nô Bộc: bạn bè/thuộc hạ; vẫn phụ sau Phu–Phúc–Tử."),
    ],
    "ĐIỀN TRẠCH": [
        ("77/170", "ref", "Nam", None, None,
         "Nam mệnh luận Điền: nhà đất gắn Tài–Quan; phá tổ thì của–danh cùng lung lay."),
        ("77/170", "ref", "Nữ", None, None,
         "Nữ mệnh luận Điền: nhà cửa vẫn xét; cường cung then vẫn Phu–Phúc–Tử."),
    ],
    "HUYNH ĐỆ": [
        ("77/170", "ref", "Nam", None, None,
         "Nam mệnh luận Huynh Đệ: anh em/bằng hữu gắn giao tế–Quan khi cần trợ lực."),
        ("77/170", "ref", "Nữ", None, None,
         "Nữ mệnh luận Huynh Đệ: anh chị em vẫn xét; không thay Phu–Phúc–Tử làm then."),
    ],
}


def extract_gender_curated(palace: str, code: str):
    rules = []
    for i, row in enumerate(GENDER_CURATED.get(palace, []), 1):
        pages, sev, gender, any_stars, groups, text = row
        kw = {"gender": gender}
        if any_stars:
            kw["anyStars"] = any_stars
        if groups:
            kw["allGroups"] = groups
        rules.append(make(
            f"{code}-GD-{i:02d}", pages, text, sev, source="VTL", **kw
        ))
    return rules


# QNB then — viết lại tay theo ý sách (tránh OCR dính khoảng trắng của PDF).
QNB_CURATED = {
    "THIÊN DI": [
        ("4/463", "info", ["Thái Âm"], None, "Thái Âm tại Thiên Di: QNB cho cự thương cao cổ — cửa buôn bán lớn nếu không bị sát phá."),
        ("4/463", "hung", None, [["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"]], "Hung tinh hội vào Thiên Di: hình thương, dễ phạt/thương, có cửa phá tán tổ nghiệp khi xuất ngoại."),
        ("17/463", "info", ["Vũ Khúc"], None, "Vũ Khúc cư Thiên Di: QNB cũng nghiêng tay thương lớn — tài khí ngoài nhà mở."),
        ("17/463", "hung", ["Thiên Hình"], None, "Hình Sát hội Thiên Di: dễ kết duyên/đi xa, ly hương viễn phối."),
        ("26/463", "hung", None, None, "Thiên Di gặp nhiều cách xấu: khó giữ tổ nghiệp — xuất tổ ly gia, lìa quê dễ xảy."),
        ("39/463", "hung", ["Thiên Hình", "Hóa Kỵ"], None, "Hình–Kỵ–Sát ở Thiên Di (và Tật Ách): chung thân tàn tật/cô độc, thọ dễ ngắn."),
        ("55/463", "hung", ["Thiên Riêu"], None, "Thiên Riêu (Diêu) đụng Thiên Di/Thân Mệnh: khí dâm đãng, hạn gặp dễ kết duyên không theo lễ."),
        ("173/463", "info", ["Thiên Lương"], None, "Thiên Lương gia cát tọa Thiên Di: thần thương cao cổ — buôn bán lớn."),
        ("187/463", "hung", None, [["Liêm Trinh"], ["Thất Sát", "Phá Quân"]], "Liêm hội Sát/Phá ở Thiên Di: có cửa chết ngoài đường — không nói nhẹ."),
        ("232/463", "info", ["Lộc Tồn"], None, "Lộc Tồn đối hướng/thủ Thiên Di tam hợp gặp lợi lộc: tay trắng dễ mở cơ đồ nếu không sát."),
    ],
    "QUAN LỘC": [
        ("17/463", "hung", ["Liêm Trinh"], None, "Liêm Trinh ở Quan Lộc gặp khí Hao/sát: QNB nghiêng cửa gông xiềng tù tội — không nói nhẹ."),
        ("36/463", "hung", ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh"], None, "Sát tinh nặng tại Quan Lộc: chủ hình trượng đòn roi — đường danh dễ đụng hình."),
        ("41/463", "hung", None, None, "Quan Lộc bị khí xấu: chủ thanh bần — danh không nuôi nổi thân."),
        ("275/463", "info", ["Thái Dương"], None, "Nhật thủ Quan Lộc (cách Nhật xuất Phù Tang kiểu): cửa quý/quan nếu đắc và có cát."),
        ("456/463", "info", ["Tả Phù", "Hữu Bật"], None, "Tả Hữu giáp/củng Tài–Quan: y lộc phong doanh — quan tài cùng được nâng."),
        ("274/463", "ref", None, None, "Nam mệnh: sau Thân/Mệnh phải xem Tài–Quan–Di; cả ba miếu vượng mới nói cát bền."),
    ],
    "TÀI BẠCH": [
        ("9/463", "hung", None, None, "Tài cư Không Vong: muốn ba phải làm bốn — tài trí bị án ngữ, vất vả."),
        ("36/463", "hung", None, None, "Sát tại Tài Bạch: tâm ý cạnh tranh; của dễ như nước sôi đổ tuyết nếu hãm."),
        ("41/463", "hung", None, None, "Tài Bạch khí xấu: tan hết của — không tô 'vẫn ổn'."),
        ("274/463", "info", ["Vũ Khúc"], None, "Nhật Nguyệt giáp Tài / Vũ thủ Tài: định phú cục then — Tài Bạch cùng hưởng."),
        ("279/463", "hung", ["Lộc Tồn", "Hóa Lộc"], None, "Lộc tọa Không Vong lại gặp Không Kiếp: lưỡng trùng hại lộc — của mất gốc."),
        ("459/463", "hung", None, [["Địa Không"], ["Địa Kiếp"]], "Kiếp Không lâm Tài/Phúc hướng: sinh lai bần tiện."),
    ],
    "PHU THÊ": [
        ("17/463", "info", ["Thái Âm", "Văn Khúc"], None, "Thái Âm hợp Văn Khúc ở Thê: hàn lâm thanh dị — duyên thanh/cao."),
        ("35/463", "info", None, None, "Một số cục xấu mà gặp Không Vong trên khí dâm/hoa: QNB cho đường hóa đoan chính."),
        ("36/463", "hung", None, None, "Sát tại Phu Thê: dễ bất chính, nhân duyên trắc trở, tới lui khó toàn."),
        ("41/463", "hung", None, None, "Phu Thê khí xấu: bất chính — nhân duyên khó trọn."),
        ("93/463", "ref", None, None, "Xem nữ: Phu–Phúc–Tử là cường cung then; Mệnh quý mà ba cung này xấu thì vô dụng."),
        ("118/463", "hung", None, None, "Nữ: sát thủ/chiếu + Phu xấu, thêm Mệnh vô chính — suốt đời ly khắc."),
        ("456/463", "info", ["Hồng Loan", "Đào Hoa"], None, "Hồng–Đào hội Phu Thê đắc: duyên đẹp/sớm nếu không sát phá."),
        ("459/463", "hung", None, [["Địa Không"], ["Địa Kiếp"]], "Kiếp–Không lâm Phu Thê: duyên dễ đứt, cô độc."),
        ("17/463", "hung", ["Hóa Kỵ"], None, "Hóa Kỵ độc thủ Phu: tô tình chưa dứt mới tình đã vui — duyên loạn."),
    ],
    "PHÚC ĐỨC": [
        ("15/463", "hung", ["Địa Kiếp"], None, "Phúc Đức gặp Địa Kiếp/Không Vong: lang thang vô định."),
        ("36/463", "ref", None, None, "Sát tại Phúc Đức: họa của nó có chỗ được coi nhẹ hơn vài cung khác — vẫn phải đọc đủ."),
        ("41/463", "hung", None, None, "Phúc Đức khí xấu: lắm tai nhiều nạn."),
        ("201/463", "hung", ["Thất Sát"], None, "Thất Sát đơn thủ Phúc Đức — nữ nhân thiết kỵ, không phù hợp."),
        ("451/463", "info", ["Văn Xương", "Văn Khúc"], None, "Xương Khúc + cát ở Phúc Đức: ngọc tụ thiên hương — phúc văn dày."),
        ("459/463", "hung", None, [["Địa Không"], ["Địa Kiếp"]], "Kiếp Không lâm Phúc hướng: bần tiện."),
        ("274/463", "info", ["Hóa Lộc", "Hóa Khoa"], None, "Lộc–Khoa hội Phúc: hưởng thụ/âm đức được nâng nếu không sát."),
        ("36/463", "hung", ["Tham Lang"], None, "Tham Lang hãm ở Phúc: lao tâm khổ tứ — phúc mỏng."),
    ],
    "PHỤ MẪU": [
        ("4/463", "hung", None, [["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp"]], "Hung tinh hội Phụ Mẫu: hình khắc cha mẹ, dễ phạt/thương, có cửa phát tán tổ."),
        ("17/463", "hung", None, None, "Hung tinh giao hội Tướng Mạo/Phụ Mẫu: thương hình kỳ diện — phụ mẫu/dung mạo bị khắc."),
        ("36/463", "hung", None, None, "Sát tại Phụ Mẫu: bị từ mặt — cắt đứt tình nghĩa cha mẹ–con cái."),
        ("41/463", "hung", None, None, "Phụ Mẫu khí xấu: hình khắc, có pha tướng."),
        ("132/463", "ref", None, None, "Quyết đại hạn: dương nam âm nữ khởi thuận từ cung trước Mệnh (Phụ Mẫu) — dùng khi luận hạn, không xóa luận gốc cung."),
    ],
    "NÔ BỘC": [
        ("36/463", "hung", None, None, "Sát tại Nô Bộc: kẻ dưới thường xuyên oán trách."),
        ("41/463", "hung", None, None, "Nô Bộc khí xấu: bị dưới chê bai, oán trách rồi bỏ đi."),
        ("458/463", "hung", ["Hóa Quyền", "Hóa Lộc"], None, "Quyền–Lộc cát tinh dồn Nô Bộc: quan quý cũng phải bôn ba."),
        ("456/463", "info", ["Tả Phù", "Hữu Bật"], None, "Tả Hữu giúp khung thuộc hạ/bạn bè: dễ được người theo nếu không sát."),
    ],
    "ĐIỀN TRẠCH": [
        ("17/463", "info", ["Lộc Tồn", "Hóa Lộc"], None, "Lộc thủ/chiếu Điền Trạch: lạn cốc đôi kim — thóc tiền đầy."),
        ("36/463", "hung", None, None, "Sát tại Điền Trạch: phá đãng tổ nghiệp."),
        ("41/463", "hung", None, None, "Điền Trạch hãm/khí xấu: phá đãng cơ nghiệp tổ tông."),
        ("274/463", "info", ["Thiên Tướng"], None, "Ấm Ấn củng Thân lâm Điền: Lương–Tướng xung củng thì hay — đừng tọa Không Vong."),
        ("274/463", "info", ["Thái Dương", "Thái Âm"], None, "Nhật Nguyệt lâm Điền chiếu bích: hỉ cư Mộ cung — đất cát có chỗ dựa."),
        ("112/463", "info", ["Thiên Tướng", "Thiên Lương"], None, "Tài Ấm giáp Ấn kiểu Tướng thủ / Lương–Vũ giáp: Điền cũng thế — phú cục then."),
    ],
    "TẬT ÁCH": [
        ("4/463", "hung", ["Cự Môn", "Hóa Kỵ"], None, "Cự–Kỵ đồng cư Thân/Mệnh/Tật: mê muội, nghèo khổ, yếu ớt càng nhiều."),
        ("13/463", "hung", ["Kình Dương", "Đà La"], None, "Kình Đà thủ Tật Ách: mắt kém/đau/mờ."),
        ("15/463", "hung", ["Hỏa Tinh", "Linh Tinh"], None, "Hỏa Linh đến khung Tật/Di: đường đời nhiều sóng dữ."),
        ("36/463", "hung", ["Thiên Hình", "Hóa Kỵ"], None, "Tật Ách gặp Hình Kỵ: tai nạn cho mắt; sát lâm chủ tàn tật."),
        ("39/463", "hung", ["Thiên Hình", "Hóa Kỵ"], None, "Hình Kỵ Sát ở Tật Ách: chung thân tàn tật, cô độc, thọ khó dài."),
        ("41/463", "hung", None, None, "Tật Ách khí xấu: lưng gù chân khuyu — hình thể bị khắc."),
        ("170/463", "hung", None, None, "Nhật Nguyệt Tật Ách Mệnh có Không Vong: chắc chắn tật như lưng gù, mắt mù."),
    ],
    "HUYNH ĐỆ": [
        ("22/463", "ref", None, None, "Huynh Đệ là một trong các cung QNB nhắc khi xét hạn/âm dương khởi — luận anh em vẫn phải dựa phú nôm và sao thủ."),
        ("36/463", "hung", None, None, "Sát đụng bào cung: anh em bạn bè dễ bất hòa/hình khắc."),
        ("41/463", "hung", None, None, "Huynh Đệ khí xấu: anh em hình khắc, tình nghĩa mỏng."),
        ("132/463", "ref", None, None, "Âm nam dương nữ khởi nghịch từ cung sau Mệnh (Huynh Đệ) khi an đại hạn — tách khỏi luận gốc cung."),
        ("50/463", "ref", None, None, "QNB có chỗ nhắc Huynh Đệ trong hệ hạn; không dùng hạn để xóa sao gốc trên cung."),
        ("456/463", "info", ["Tả Phù", "Hữu Bật"], None, "Tả Hữu giáp/củng bào cung: anh em dễ nâng đỡ nhau nếu không sát phá."),
        ("459/463", "hung", None, [["Địa Không"], ["Địa Kiếp"]], "Kiếp–Không lâm Huynh Đệ: anh em dễ ly tán/cô độc."),
        ("17/463", "hung", ["Kình Dương", "Đà La"], None, "Kình Đà hội bào cung: hình khắc anh em, tranh chấp nội bộ."),
    ],
    "TỬ TỨC": [
        ("36/463", "hung", None, None, "Sát tại Tử Tức: chiêu chuốc tổn hại cho con; tuy có mà như không."),
        ("41/463", "info", None, None, "Tử Tức khí trước thời tổn thất, sau thời mới thành đạt — chậm có con/yên."),
        ("22/463", "ref", None, None, "Nữ mệnh: Tử Tức là cường cung then cùng Phu–Phúc; xấu thì Mệnh quý cũng khó nói phúc trọn."),
        ("184/463", "info", ["Tử Vi"], None, "Tử Vi đắc ở Tử Tức có cát tá: chủ sinh quý tử; độc thủ vô tướng tá thì ít ỏi cô đơn."),
        ("39/463", "hung", ["Thiên Hình", "Hóa Kỵ"], None, "Hình–Kỵ ở Tử Tức: sinh dưỡng gian; con dễ tổn nếu thêm sát."),
        ("459/463", "hung", None, [["Địa Không"], ["Địa Kiếp"]], "Kiếp–Không lâm Tử: nuôi con chẳng mát, bào thai khó toàn."),
        ("456/463", "info", ["Văn Xương", "Văn Khúc"], None, "Xương Khúc chiếu/giáp Tử: con dễ xinh/có văn nếu không sát."),
        ("274/463", "info", ["Hóa Lộc", "Hóa Quyền"], None, "Lộc–Quyền hội Tử: con dễ hiển vinh hơn cục thường."),
        ("93/463", "hung", ["Cô Thần", "Quả Tú"], None, "Cô Quả ở Tử: gian chuân vất vả về hài nhi sinh."),
        ("93/463", "hung", ["Đà La", "Hóa Kỵ"], None, "Đà–Kỵ làm hàng Tử cung: sinh con số hiếm rõ ràng."),
    ],
}


def extract_qnb_curated(palace: str, code: str):
    rules = []
    for i, row in enumerate(QNB_CURATED.get(palace, []), 1):
        pages, sev, any_stars, groups, text = row
        kw = {}
        if any_stars:
            kw["anyStars"] = any_stars
        if groups:
            kw["allGroups"] = groups
        # gắn gender nếu câu QNB đã chỉ nam/nữ
        if re.search(r"^(Nữ|Xem nữ|Nữ mệnh)\b", text) or "Nữ mệnh" in text or text.startswith("Nữ:"):
            kw["gender"] = "Nữ"
        elif re.search(r"^(Nam|Nam mệnh)\b", text) or text.startswith("Nam mệnh"):
            kw["gender"] = "Nam"
        rules.append(make(
            f"{code}-QNB-{i:02d}", pages, text, sev, source="QNB", **kw
        ))
    return rules


def palace_file(name: str) -> Path:
    return SRC / f"vtl-{name.replace(' ', '-')}.txt"


BY = {}
counts = {}
for palace in PALACES:
    code = CODE[palace]
    path = palace_file(palace)
    raw = path.read_text(encoding="utf-8") if path.exists() else ""
    pages = page_from(raw, "77/170")
    rules = []
    rules.extend(shared(palace, code, pages))
    rules.extend(extract_co_sao(palace, raw, code))
    lim = 28 if palace in ("HUYNH ĐỆ", "TỬ TỨC") else 14
    rules.extend(extract_phu(palace, raw, code, limit=lim))
    gd_rules = extract_gender_curated(palace, code)
    rules.extend(gd_rules)
    qnb_rules = extract_qnb_curated(palace, code)
    rules.extend(qnb_rules)
    # de-dupe ids
    seen_id = set()
    uniq = []
    for r in rules:
        if r["id"] in seen_id:
            continue
        seen_id.add(r["id"])
        uniq.append(r)
    BY[palace] = {
        "note": f"{palace} — {MEANING[palace]}. VTL+QNB; có nam/nữ + đắc/hãm per star + QNB then.",
        "rules": uniq,
    }
    counts[palace] = len(uniq)
    print(palace, counts[palace], "qnb", len(qnb_rules), "gd", len(gd_rules))

payload = {
    "SOURCE": {
        "book": "Vũ Tài Lục + Quách Ngọc Bội (Toàn Thư)",
        "files": [
            "tu-vi-dau-so-toan-thu-1772701327.pdf",
            "Tu Vi Dau So Toan Thu  - Quach Ngoc Boi.pdf",
        ],
        "section": "11 cung ngoài Mệnh — parity lớp then với Mệnh",
        "note": "Viết lại theo ý sách. Đủ TPTC/Tuần-Triệt/Tràng Sinh/đắc-hãm/giáp/VCD/Thân + sao VTL + QNB then. Không gồm vận hạn.",
    },
    "BY_PALACE": BY,
    "HOA_GIAI": {
        "available": False,
        "text": "Hai nguồn không nêu quy trình hóa giải cụ thể cho từng cung. Không bịa cách giải hạn.",
    },
    "COVERAGE": {
        "status": "upgrade-gender-dacham-qnb-v1",
        "palaces": PALACES,
        "counts": counts,
        "layers": [
            "chinh_tinh", "tam_phuong_tu_chinh", "tuan_triet_khong_vong",
            "vong_trang_sinh", "dac_ham", "dac_ham_per_star", "cung_giap",
            "vo_chinh_dieu", "than_dong_cung", "phu_nom", "qnb_then",
            "gender_nam_nu",
        ],
        "parity_with_menh": True,
        "excluded": [
            "Cung Mệnh (MenhVtlSynthRules)",
            "Chương vận hạn / đại tiểu hạn chi tiết",
        ],
        "note": "Upgrade: nam/nữ + requireHam/miếu per star + QNB then dày hơn (HD/TT/Phu/Phúc). Chưa gồm vận hạn.",
    },
}

js = f"""/* =========================================================
   11 CUNG NGOÀI MỆNH — FULL (parity Mệnh)
   VTL Thập nhị cung + QNB phú then
========================================================= */

(() => {{
  "use strict";

  window.CungVtlSynthRules = {json.dumps(payload, ensure_ascii=False, indent=2)};

}})();
"""
OUT.write_text(js, encoding="utf-8")
print("TOTAL", sum(counts.values()), "->", OUT)
