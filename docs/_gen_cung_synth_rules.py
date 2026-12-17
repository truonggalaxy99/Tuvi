# -*- coding: utf-8 -*-
"""Generate rewritten synth rules for 11 cung (exclude Mệnh)."""
from __future__ import annotations

from pathlib import Path
import json
import re
from collections import Counter

uni_path = Path(r"D:\Tuvi\docs\_raw-vtl-thap-nhi-cung-unicode.txt")
uni = uni_path.read_text(encoding="utf-8")

parts = re.split(r"\\n===== PAGE (\d+) =====\\n", uni)
pages = {}
for i in range(1, len(parts), 2):
    pages[int(parts[i])] = parts[i + 1]

full = []
for num in sorted(pages):
    full.append(f"\n[[PAGE:{num}]]\n{pages[num]}")
text = "".join(full)

SECTION_MARKERS = [
    ("THIÊN DI", r"NHÒ THIÊN DI CUNG|NHỊ THIÊN DI CUNG"),
    ("QUAN LỘC", r"TAM QUAN LỘC CUNG"),
    ("TÀI BẠCH", r"TỨ TÀI BẠCH CUNG"),
    ("PHU THÊ", r"NGŨ PHU THÊ CUNG"),
    ("PHÚC ĐỨC", r"LỤC PHÚC ĐỨC CUNG"),
    ("PHỤ MẪU", r"THẤT PHỤ MẪU CUNG"),
    ("NÔ BỘC", r"BÁT NÔ BỘC CUNG"),
    ("ĐIỀN TRẠCH", r"CỬU ĐIỀN TRẠCH CUNG"),
    ("TẬT ÁCH", r"THẬP TẬT ÁCH CUNG"),
    ("HUYNH ĐỆ", r"Phú nôm cho Huynh Đệ cung"),
    ("TỬ TỨC", r"Phú nôm cho Tử Tức cung"),
]

PALACE_CODE = {
    "THIÊN DI": "TD",
    "QUAN LỘC": "QL",
    "TÀI BẠCH": "TB",
    "PHU THÊ": "PT",
    "PHÚC ĐỨC": "PD",
    "PHỤ MẪU": "PM",
    "NÔ BỘC": "NB",
    "ĐIỀN TRẠCH": "DT",
    "TẬT ÁCH": "TA",
    "HUYNH ĐỆ": "HD",
    "TỬ TỨC": "TT",
}

PALACE_MEANING = {
    "THIÊN DI": "xuất ngoại, giao tế bên ngoài, đi lại và môi trường xa nhà",
    "QUAN LỘC": "công danh, chức vị, đường sự nghiệp",
    "TÀI BẠCH": "tiền bạc, của cải, cách kiếm và giữ tài",
    "PHU THÊ": "hôn nhân, vợ/chồng, duyên đôi",
    "PHÚC ĐỨC": "phúc thọ, hưởng thụ, nền âm đức",
    "PHỤ MẪU": "cha mẹ, ân dưỡng và khắc kỷ với phụ mẫu",
    "NÔ BỘC": "bạn bè, thuộc hạ, người giúp việc/đồng sự",
    "ĐIỀN TRẠCH": "nhà cửa, đất đai, cơ nghiệp bất động",
    "TẬT ÁCH": "bệnh tật, tai nạn, chỗ yếu thân",
    "HUYNH ĐỆ": "anh chị em, bằng hữu thân",
    "TỬ TỨC": "con cái, dòng dõi",
}

STAR_NAMES = sorted({
    "Tử Vi", "Thiên Cơ", "Thiên Cô", "Thái Dương", "Vũ Khúc", "Thiên Đồng",
    "Liêm Trinh", "Thiên Phủ", "Thái Âm", "Thái Aâm", "Tham Lang", "Cự Môn",
    "Thiên Tướng", "Thiên Lương", "Thất Sát", "Phá Quân",
    "Văn Xương", "Văn Khúc", "Tả Phù", "Tả Phụ", "Hữu Bật",
    "Thiên Khôi", "Thiên Việt", "Lộc Tồn", "Kình Dương", "Kinh Dương", "Đà La",
    "Hỏa Tinh", "Hoả Tinh", "Linh Tinh", "Hóa Lộc", "Hoá Lộc", "Hóa Quyền",
    "Hoá Quyền", "Hóa Khoa", "Hoá Khoa", "Hóa Kỵ", "Hoá Kỵ", "Hoá Kò",
    "Địa Không", "Địa Kiếp", "Thiên Mã", "Hồng Loan", "Đào Hoa",
}, key=len, reverse=True)

ALIAS = {
    "Thiên Cô": "Thiên Cơ",
    "Thái Aâm": "Thái Âm",
    "Tả Phụ": "Tả Phù",
    "Hoả Tinh": "Hỏa Tinh",
    "Hoá Lộc": "Hóa Lộc",
    "Hoá Quyền": "Hóa Quyền",
    "Hoá Khoa": "Hóa Khoa",
    "Hoá Kỵ": "Hóa Kỵ",
    "Hoá Kò": "Hóa Kỵ",
    "Kinh Dương": "Kình Dương",
}


def clean_line(s: str) -> str:
    s = re.sub(r"\s+", " ", s).strip()
    reps = [
        ("chæ", "chỉ"), ("vối", "với"), ("lồi", "lối"), ("bò ", "bị "),
        ("Bò ", "Bị "), ("thò ", "thị "), ("mối ", "mới "), ("tónh", "tĩnh"),
        ("trộ", "trợ"), ("lốn", "lớn"), ("sộ", "sợ"), ("đồi ", "đời "),
        ("hôn ", "hơn "), ("Aâm", "Âm"), ("Hoả", "Hỏa"), ("Hoá", "Hóa"),
        ("Kò", "Kỵ"), ("miếu đòa", "miếu địa"), ("hãm đòa", "hãm địa"),
        ("đòa", "địa"), ("quí", "quý"), ("toạ", "tọa"), ("ngọai", "ngoại"),
        ("phù trộ", "phù trợ"), ("trợ lực", "trợ lực"), ("Đòa", "Địa"),
        ("Khổng", "Không"), ("không Kiếp", "Không Kiếp"),
        ("bất toaị", "bất toại"), ("liều lónh", "liều lĩnh"),
        ("lao bát", "lao bác"), ("cô đồ", "cơ đồ"),
    ]
    for a, b in reps:
        s = s.replace(a, b)
    s = s.replace("Thiên Cô", "Thiên Cơ")
    return s


def page_of(abs_pos: int) -> str:
    before = text.rfind("[[PAGE:", 0, abs_pos)
    if before < 0:
        return "?"
    m = re.match(r"\[\[PAGE:(\d+)\]\]", text[before:])
    return m.group(1) if m else "?"


def severity_of(para: str) -> str:
    low = para.lower()
    hung_kw = [
        "hãm", "khắc", "phá", "yểu", "hung", "tai", "bệnh", "bại",
        "cô độc", "bần", "khổ", "bất an", "chết", "tàn", "ly", "oán",
        "thua", "bôn", "lênh đênh", "thị phi", "họa",
    ]
    info_kw = [
        "tốt", "phú", "quý", "phát", "an ", "thọ", "cát", "đắc", "vinh",
        "hiển", "phúc", "toại", "giàu",
    ]
    if any(k in low for k in hung_kw):
        return "hung"
    if any(k in low for k in info_kw):
        return "info"
    return "ref"


def rewrite_co_sao(palace: str, para: str, star: str) -> str:
    """Short rewritten prose — keep nghĩa sách, bỏ mở đầu 'Có sao'."""
    body = para
    if body.startswith("Có sao "):
        body = body[len("Có sao "):]
    # trim trailing section bleed
    body = re.split(r"Phú đoán|Xin lược|TAM |TỨ |NGŨ |LỤC |THẤT |BÁT |CỬU |THẬP ", body)[0]
    body = clean_line(body)
    # compress length
    if len(body) > 320:
        body = body[:317].rstrip(" ;,.") + "…"
    meaning = PALACE_MEANING[palace]
    return f"{star} tại {palace} ({meaning}): {body}"


starts = []
for name, pat in SECTION_MARKERS:
    m = re.search(pat, text, flags=re.I)
    if not m:
        raise SystemExit(f"missing section {name}")
    starts.append((m.start(), name))
starts.sort()

sections = {}
for i, (pos, name) in enumerate(starts):
    end = starts[i + 1][0] if i + 1 < len(starts) else len(text)
    chunk = text[pos:end]
    cut = re.search(r"Đã nói số mệnh tất phải nói vận hạn", chunk)
    if cut:
        chunk = chunk[: cut.start()]
    sections[name] = chunk


def make_rule(rid, pages, text, severity="info", source="VTL", requireHam=False, **when_kwargs):
    when = {}
    for k, v in when_kwargs.items():
        if v is None or v is False:
            continue
        key = "requireAllGroups" if k == "allGroups" else k
        when[key] = v
    return {
        "id": rid,
        "pages": pages,
        "source": source,
        "when": when,
        "requireHam": requireHam,
        "severity": severity,
        "text": text,
    }


def shared_layers(palace: str, code: str, page_hint: str):
    meaning = PALACE_MEANING[palace]
    rules = []
    rules.append(make_rule(
        f"{code}-BASE-01", page_hint,
        f"Luận {palace} trước hết xem chính tinh thủ cung, đắc/hãm, rồi mới xét hội/chiếu tam phương tứ chính. Cung này chủ về {meaning}.",
        severity="ref"))
    rules.append(make_rule(
        f"{code}-TPTC-01", page_hint,
        f"Sao thủ phải ở {palace}; sao hội/củng/chiếu (Tả Hữu, Khoa Quyền Lộc, sát…) xét trên cả tam phương tứ chính của cung này.",
        severity="ref"))
    rules.append(make_rule(
        f"{code}-DH-01", page_hint,
        f"Chính tinh thủ {palace} miếu/vượng: lực thuận mở cho {meaning} — vẫn phải xem Tuần/Triệt và sát giáp/chiếu.",
        severity="info", requireMieuVuong=True))
    rules.append(make_rule(
        f"{code}-DH-02", page_hint,
        f"Chính tinh thủ {palace} hãm/bình: mặt khó lộ trước trên {meaning}; cần cát cứu mới nói gỡ.",
        severity="hung", requireHam=True))
    rules.append(make_rule(
        f"{code}-VOID-01", page_hint,
        f"{palace} đóng Tuần/Triệt (Không Vong): lực sao bị án ngữ — cát mất phần tốt, sát cũng mất uy. Đắc/hãm lúc này thành then.",
        severity="hung", anyVoidOnMenh=True))
    rules.append(make_rule(
        f"{code}-VTS-01", page_hint,
        f"{palace} an Sinh–Vượng (Tràng Sinh/Đế Vượng): khí cường hơn trên {meaning} nếu không lạc Không Vong.",
        severity="info", trangSinh=["Tràng Sinh", "Đế Vượng"]))
    rules.append(make_rule(
        f"{code}-VTS-02", page_hint,
        f"{palace} an Bệnh/Tử/Mộ/Tuyệt: khí bại tuyệt — {meaning} dễ nghiêng hung nếu thiếu cát miếu.",
        severity="hung", trangSinh=["Bệnh", "Tử", "Mộ", "Tuyệt"]))
    rules.append(make_rule(
        f"{code}-GIAP-01", page_hint,
        f"Tả–Hữu giáp {palace}: quý cách — hai bên kẹp nâng {meaning}.",
        severity="info", giapSplitPairs=[["Tả Phù"], ["Hữu Bật"]]))
    rules.append(make_rule(
        f"{code}-GIAP-02", page_hint,
        f"Kiếp–Không giáp {palace}: bại cục — cô độc/hao tổn đụng vào {meaning}.",
        severity="hung", giapSplitPairs=[["Địa Kiếp"], ["Địa Không"]]))
    rules.append(make_rule(
        f"{code}-GIAP-03", page_hint,
        f"Hỏa–Linh giáp {palace}: bại cục — lửa kẹp ngoài, {meaning} dễ đứt đoạn/bạo phát.",
        severity="hung", giapSplitPairs=[["Hỏa Tinh"], ["Linh Tinh"]]))
    rules.append(make_rule(
        f"{code}-VCD-01", page_hint,
        f"{palace} vô chính diệu: mượn chính tinh đối cung mà luận, lực yếu hơn thủ; không đọc như có chính tinh tọa thủ.",
        severity="ref", voChinhDieu=True))
    rules.append(make_rule(
        f"{code}-THAN-01", page_hint,
        f"Thân đóng tại {palace}: dụng gắn vào {meaning} — tốt/xấu của cung này ảnh hưởng rõ phần biểu lộ đời sống.",
        severity="ref", thanDong=True))
    return rules


def extract_star_rules(palace: str, sec: str, code: str):
    rules = []
    chunks = re.split(r"(?=Có sao )", sec)
    seen = set()
    idx = 0
    for ch in chunks:
        ch = ch.strip()
        if not ch.startswith("Có sao "):
            continue
        para = clean_line(ch)
        para = re.split(
            r"Phú (?:đoán|nôm)|Xin (?:được|lược) chép|BÁT |CỬU |THẬP |THẤT |LỤC |NGŨ |TỨ |TAM |NHỊ |NHẤT |NHÒ ",
            para,
        )[0]
        para = clean_line(para)
        if len(para) < 28:
            continue
        rest = para[len("Có sao "):]
        star = None
        for sn in STAR_NAMES:
            if rest.startswith(sn):
                star = ALIAS.get(sn, sn)
                break
        if not star or star in seen:
            continue
        seen.add(star)
        idx += 1
        loc = text.find(ch[:40])
        pg = page_of(loc if loc >= 0 else 0)
        body = rewrite_co_sao(palace, para, star)
        rules.append(make_rule(
            f"{code}-ST-{idx:02d}",
            f"{pg}/170",
            body,
            severity=severity_of(para),
            anyStars=[star],
        ))
        # companion hung if sát in text with same star
        if re.search(r"(Dương Đà|Kình|Hỏa|Linh|Không Kiếp|Kiếp Không|Hóa Kỵ)", para):
            rules.append(make_rule(
                f"{code}-ST-{idx:02d}S",
                f"{pg}/170",
                f"{star} ở {palace} mà khung có sát (Kình/Đà/Hỏa/Linh/Không/Kiếp/Kỵ) hội/chiếu: sách nghiêng chiều bất lợi trên {PALACE_MEANING[palace]} — không nói giảm.",
                severity="hung",
                allGroups=[[star], ["Kình Dương", "Đà La", "Hỏa Tinh", "Linh Tinh", "Địa Không", "Địa Kiếp", "Hóa Kỵ"]],
            ))
    return rules


def extract_phu(palace: str, sec: str, code: str, limit=12):
    items = []
    for m in re.finditer(r"(?m)^\s*[a-z]\)\s*(.+)$|^\s*[-–]\s*(.+\S)\s*$", sec):
        line = clean_line(m.group(1) or m.group(2) or "")
        if len(line) < 18:
            continue
        if line.startswith("Có sao") or "[[PAGE" in line:
            continue
        if not re.search(r"(cung|Cung|hội|ngộ|chiếu|phùng|Triệt|Tuần|giáp|Mã|Kiếp|Không)", line):
            continue
        loc = text.find(line[:30])
        pg = page_of(loc if loc >= 0 else 0)
        items.append(make_rule(
            f"{code}-PHU-{len(items)+1:02d}",
            f"{pg}/170",
            f"Phú nôm {palace}: {line[:220]}",
            severity="ref",
        ))
        if len(items) >= limit:
            break
    # unique
    seen = set()
    out = []
    for it in items:
        if it["text"] in seen:
            continue
        seen.add(it["text"])
        out.append(it)
    return out


BY_PALACE = {}
counts = {}

for palace in PALACE_CODE:
    code = PALACE_CODE[palace]
    sec = sections[palace]
    # page hint from first page marker in section
    loc = text.find(sec[:50])
    page_hint = f"{page_of(loc)}/170"
    note = (
        f"VTL Thập nhị cung — {palace}: {PALACE_MEANING[palace]}."
        + (" Ưu tiên phú nôm; Toàn Thư gốc mỏng." if palace in ("HUYNH ĐỆ", "TỬ TỨC") else "")
    )
    rules = []
    rules.extend(shared_layers(palace, code, page_hint))
    if palace in ("HUYNH ĐỆ", "TỬ TỨC"):
        rules.extend(extract_phu(palace, sec, code, limit=18))
        # still try Có sao if any
        rules.extend(extract_star_rules(palace, sec, code))
    else:
        rules.extend(extract_star_rules(palace, sec, code))
        rules.extend(extract_phu(palace, sec, code, limit=8))
    BY_PALACE[palace] = {"note": note, "rules": rules}
    counts[palace] = len(rules)

payload = {
    "SOURCE": {
        "book": "Tử Vi Đẩu Số Toàn Thư – Vũ Tài Lục (Thập nhị cung)",
        "files": ["tu-vi-dau-so-toan-thu-1772701327.pdf"],
        "section": "11 cung ngoài Mệnh — tổng hợp theo mô típ Mệnh",
        "note": "Viết lại theo ý sách từ bảng 'Có sao…' + phú nôm + lớp then chung (TPTC/void/Tràng Sinh/đắc-hãm/giáp/VCD/Thân). Không gồm vận hạn.",
    },
    "BY_PALACE": BY_PALACE,
    "HOA_GIAI": {
        "available": False,
        "text": "Mục Thập nhị cung VTL không nêu quy trình hóa giải cụ thể. Không bịa cách giải hạn.",
    },
    "COVERAGE": {
        "status": "complete-11-cung-static",
        "palaces": list(PALACE_CODE.keys()),
        "counts": counts,
        "layers": [
            "chinh_tinh_co_sao",
            "tam_phuong_tu_chinh",
            "tuan_triet",
            "vong_trang_sinh",
            "dac_ham",
            "cung_giap",
            "vo_chinh_dieu",
            "than_dong_cung",
            "phu_nom",
        ],
        "excluded": [
            "Cung Mệnh (đã tách MenhVtlSynthRules)",
            "Chương vận hạn",
        ],
        "note": "11 cung còn lại đã mã hóa theo mô típ Mệnh từ VTL. QNB chi tiết cục/chi vẫn ưu tiên ở Mệnh.",
    },
}

out = Path(r"D:\Tuvi\knowledge\cung-vtl-synth-rules.js")
js = f"""/* =========================================================
   11 CUNG NGOÀI MỆNH — RULE TỔNG HỢP (mô típ Mệnh)
   Nguồn: Vũ Tài Lục – Thập nhị cung luận
   Viết lại theo ý sách, không trích nguyên văn OCR thô.
========================================================= */

(() => {{
  "use strict";

  window.CungVtlSynthRules = {json.dumps(payload, ensure_ascii=False, indent=2)};

}})();
"""
out.write_text(js, encoding="utf-8")
print("wrote", out, "bytes", out.stat().st_size)
print("counts", counts)
print("total", sum(counts.values()))
print("palaces", len(BY_PALACE))
