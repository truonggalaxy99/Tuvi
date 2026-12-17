# -*- coding: utf-8 -*-
"""Generate knowledge/vtl-thap-nhi-cung-rules.js from unicode extract."""
from pathlib import Path
import json
import re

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
  ("MỆNH", r"NHẤT CUNG MỆNH"),
  ("THIÊN DI", r"NHỊ THIÊN DI CUNG|NHÒ THIÊN DI CUNG"),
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

starts = []
for name, pat in SECTION_MARKERS:
  m = re.search(pat, text, flags=re.I)
  if m:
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

STAR_NAMES = sorted({
  "Tử Vi", "Thiên Cơ", "Thiên Cô", "Thái Dương", "Vũ Khúc", "Thiên Đồng",
  "Liêm Trinh", "Thiên Phủ", "Thái Âm", "Thái Aâm", "Tham Lang", "Cự Môn",
  "Thiên Tướng", "Thiên Lương", "Thất Sát", "Phá Quân",
  "Văn Xương", "Văn Khúc", "Tả Phù", "Tả Phụ", "Hữu Bật",
  "Thiên Khôi", "Thiên Việt", "Lộc Tồn", "Lộc Toàn", "Kình Dương", "Đà La",
  "Hỏa Tinh", "Hoả Tinh", "Linh Tinh", "Hóa Lộc", "Hoá Lộc", "Hóa Quyền",
  "Hoá Quyền", "Hóa Khoa", "Hoá Khoa", "Hóa Kỵ", "Hoá Kỵ", "Hoá Kò",
  "Địa Không", "Địa Kiếp", "Thiên Mã", "Kinh Dương", "Đà La",
}, key=len, reverse=True)

ALIAS = {
  "Thiên Cô": "Thiên Cơ",
  "Thái Aâm": "Thái Âm",
  "Tả Phụ": "Tả Phù",
  "Lộc Toàn": "Lộc Tồn",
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
    ("thò ", "thị "), ("mối ", "mới "), ("tónh", "tĩnh"), ("trộ", "trợ"),
    ("lốn", "lớn"), ("sộ", "sợ"), ("đồi ", "đời "), ("hôn ", "hơn "),
    ("Aâm", "Âm"), ("Hoả", "Hỏa"), ("Hoá", "Hóa"), ("Kò", "Kỵ"),
    ("miếu đòa", "miếu địa"), ("ñịa", "địa"),
  ]
  for a, b in reps:
    s = s.replace(a, b)
  return s


def page_of(abs_pos: int) -> str:
  before = text.rfind("[[PAGE:", 0, abs_pos)
  if before < 0:
    return "?"
  m = re.match(r"\[\[PAGE:(\d+)\]\]", text[before:])
  return m.group(1) if m else "?"


def extract_co_sao(palace: str, sec: str):
  rules = []
  chunks = re.split(r"(?=Có sao )", sec)
  for ch in chunks:
    ch = ch.strip()
    if not ch.startswith("Có sao "):
      continue
    para = clean_line(ch)
    para = re.split(
      r"Phú (?:đoán|nôm)|Xin (?:được|lược) chép|BÁT |CỬU |THẬP |THẤT |LỤC |NGŨ |TỨ |TAM |NHỊ |NHẤT ",
      para,
    )[0]
    para = clean_line(para)
    if len(para) < 24:
      continue

    rest = para[len("Có sao "):]
    star = None
    for sn in STAR_NAMES:
      if rest.startswith(sn):
        star = ALIAS.get(sn, sn)
        break
    if not star:
      continue

    loc = text.find(ch[:50])
    pg = page_of(loc if loc >= 0 else 0)

    hung_kw = [
      "hãm", "xấu", "khắc", "phá", "yểu", "hung", "tai", "bệnh",
      "phản", "oán", "cô độc", "bần", "khổ", "bất an", "bất",
    ]
    severity = "hung" if any(k in para.lower() for k in hung_kw) else "info"

    # mild OCR cleanup already done; truncate very long blobs
    rules.append({
      "id": f"VTL-{palace}-{star}",
      "palace": palace,
      "pages": f"{pg}/170",
      "when": {"anyStars": [star]},
      "severity": severity,
      "text": para[:480],
    })

  # de-dupe by star keep first
  seen = set()
  out = []
  for r in rules:
    key = r["when"]["anyStars"][0]
    if key in seen:
      continue
    seen.add(key)
    out.append(r)
  return out


def extract_phu_bullets(palace: str, sec: str):
  items = []
  for m in re.finditer(r"(?m)^\s*[-–]?\s*(.+\S)\s*$", sec):
    line = clean_line(m.group(1))
    if len(line) < 20 or line.startswith("Có sao"):
      continue
    if "Phú" in line and "ra sao" in line:
      continue
    if "[[PAGE" in line or line.startswith("TỬ VI"):
      continue
    # keep verse-like
    if not re.search(r"(cung|Cung|hội|ngộ|chiếu|phùng|Triệt|Tuần)", line):
      continue
    loc = text.find(line[:40], text.find(sec[:40]) if sec else 0)
    pg = page_of(loc if loc >= 0 else 0)
    items.append({
      "id": f"VTL-{palace}-PHU-{len(items)+1:02d}",
      "palace": palace,
      "pages": f"{pg}/170",
      "kind": "phu-nom",
      "severity": "ref",
      "text": line[:260],
    })
  # unique
  seen = set()
  out = []
  for it in items:
    if it["text"] in seen:
      continue
    seen.add(it["text"])
    out.append(it)
  return out[:20]


PALACE_NOTES = {
  "MỆNH": "Trong Vũ Tài Lục, cung Mệnh chủ yếu là ca quyết theo chính tinh thủ Mệnh (nam mạng) + đoạn 'Nghĩa là'. Rule máy ưu tiên các cung có bảng 'Có sao…'.",
  "HUYNH ĐỆ": "Sách ghi Toàn Thư gốc tầm thường về số anh em; phần dùng được chủ yếu là phú nôm tiên nhân.",
  "TỬ TỨC": "Tương tự Huynh Đệ: ưu tiên phú nôm, không bịa số con.",
}

all_rules = []
phu_rules = []
for palace in [
  "MỆNH", "PHỤ MẪU", "PHÚC ĐỨC", "ĐIỀN TRẠCH", "QUAN LỘC", "NÔ BỘC",
  "THIÊN DI", "TẬT ÁCH", "TÀI BẠCH", "TỬ TỨC", "PHU THÊ", "HUYNH ĐỆ",
]:
  sec = sections.get(palace, "")
  if not sec:
    continue
  all_rules.extend(extract_co_sao(palace, sec))
  if palace in ("HUYNH ĐỆ", "TỬ TỨC", "MỆNH"):
    phu_rules.extend(extract_phu_bullets(palace, sec))

# Also pull a few Mệnh 'Nghĩa là' blocks as ref notes keyed by nearby star ca titles
menh_refs = []
menh = sections.get("MỆNH", "")
for m in re.finditer(r"Nam Mệnh ([^\n]+) ca\s*(.*?)Nghĩa là\s*:\s*(.+?)(?=Nam Mệnh|Trước hết|\\n=====|NHÒ |NHỊ |$)", menh, flags=re.S):
  star_line = clean_line(m.group(1))
  meaning = clean_line(m.group(3))[:520]
  star = None
  for sn in STAR_NAMES:
    if sn in star_line or star_line.startswith(sn):
      star = ALIAS.get(sn, sn)
      break
  if not star:
    # title often 'Tử Vi' alone
    for sn in STAR_NAMES:
      if sn.lower() in star_line.lower():
        star = ALIAS.get(sn, sn)
        break
  if not star:
    continue
  loc = text.find(m.group(0)[:40])
  pg = page_of(loc if loc >= 0 else 0)
  menh_refs.append({
    "id": f"VTL-MỆNH-CA-{star}",
    "palace": "MỆNH",
    "pages": f"{pg}/170",
    "when": {"anyStars": [star]},
    "severity": "info",
    "text": meaning,
  })

# de-dupe menh by star
seen = set()
menh_clean = []
for r in menh_refs:
  k = r["when"]["anyStars"][0]
  if k in seen:
    continue
  seen.add(k)
  menh_clean.append(r)

payload = {
  "SOURCE": {
    "book": "Tử Vi Đẩu Số Toàn Thư – Vũ Tài Lục dịch & bình chú",
    "file": "tu-vi-dau-so-toan-thu-1772701327.pdf",
    "section": "Thập nhị cung luận",
    "note": "Bản áp dụng lần 1 từ extract PDF (encoding VNI). Một số chữ OCR có thể còn lệch nhẹ; ưu tiên đối chiếu PDF khi tranh cãi.",
  },
  "PALACE_NOTES": PALACE_NOTES,
  "PALACE_STAR_RULES": all_rules + menh_clean,
  "PHU_NOM_REF": phu_rules,
  "HOA_GIAI": {
    "available": False,
    "text": "Trong mục Thập nhị cung luận (Vũ Tài Lục) đã rút, không thấy phép hóa giải / giải hạn cụ thể dạng khuyên người dùng. Hệ thống không bịa lời hóa giải.",
  },
}

out = Path(r"D:\Tuvi\knowledge\vtl-thap-nhi-cung-rules.js")
js = f"""/* =========================================================
   VŨ TÀI LỤC - THẬP NHỊ CUNG LUẬN (rules)
   Nguồn: docs/sach-tu-vi/tu-vi-dau-so-toan-thu-1772701327.pdf

   NGUYÊN TẮC:
   - Chỉ mã hóa câu sách có điều kiện sao + luận.
   - Không nội suy tổ hợp sách không viết.
========================================================= */

(() => {{
  "use strict";

  window.VtlThapNhiCungRules = {json.dumps(payload, ensure_ascii=False, indent=2)};

}})();
"""
out.write_text(js, encoding="utf-8")
print("Wrote", out)
print("palace_star_rules", len(payload["PALACE_STAR_RULES"]))
print("phu_ref", len(payload["PHU_NOM_REF"]))
print("menh_ca", len(menh_clean))
from collections import Counter
c = Counter(r["palace"] for r in payload["PALACE_STAR_RULES"])
print(dict(c))
