# -*- coding: utf-8 -*-
"""Build a human-readable DRAFT rule markdown from Vũ Tài Lục extract.
Not applied to app.
"""
from pathlib import Path
import re

uni = Path(r"D:\Tuvi\docs\_raw-vtl-thap-nhi-cung-unicode.txt").read_text(encoding="utf-8")

# Split by page markers to keep page refs
parts = re.split(r"\\n===== PAGE (\d+) =====\\n", uni)
# parts: [preamble, pageNum, pageText, pageNum, pageText, ...]
pages = {}
if len(parts) > 1:
  for i in range(1, len(parts), 2):
    num = int(parts[i])
    pages[num] = parts[i + 1]
else:
  # fallback if markers already converted oddly
  pages = {0: uni}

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
  ("PHỤ MẪU", r"THẤT PHỤ MẪU CUNG|THAÁT PHỤ MẪU CUNG"),
  ("NÔ BỘC", r"BÁT NÔ BỘC CUNG"),
  ("ĐIỀN TRẠCH", r"CỬU ĐIỀN TRẠCH CUNG|CỬU ĐIEÀN TRẠCH CUNG"),
  ("TẬT ÁCH", r"THẬP TẬT ÁCH CUNG|THẬP TẬT ÁCH CUNG|THAÄP TẬT ÁCH CUNG"),
  ("HUYNH ĐỆ", r"Phú nôm cho Huynh Đệ cung|veà hai cung Huynh Đệ|Về hai cung Huynh Đệ"),
  ("TỬ TỨC", r"Phú nôm cho Tử Tức cung"),
]

# Find starts
starts = []
for name, pat in SECTION_MARKERS:
  m = re.search(pat, text, flags=re.I)
  if m:
    starts.append((m.start(), name))
  else:
    print("MISSING SECTION:", name)

starts.sort()

sections = {}
for i, (pos, name) in enumerate(starts):
  end = starts[i + 1][0] if i + 1 < len(starts) else len(text)
  chunk = text[pos:end]
  # Stop before vận hạn chapters accidentally swallowed by Tử Tức
  cut = re.search(
    r"Đã nói số mệnh tất phải nói vận hạn|LUAÄN ĐẠI HẠN|Luận đại hạn|NHẤT MỆNH NHỊ VẬN",
    chunk,
  )
  if cut:
    chunk = chunk[: cut.start()]
  sections[name] = chunk


def page_of(chunk_start_abs: int, local_pos: int) -> str:
  abs_pos = chunk_start_abs + local_pos
  # find nearest [[PAGE:n]] before abs_pos
  before = text.rfind("[[PAGE:", 0, abs_pos)
  if before < 0:
    return "?"
  m = re.match(r"\[\[PAGE:(\d+)\]\]", text[before:])
  return m.group(1) if m else "?"


def clean_line(s: str) -> str:
  s = re.sub(r"\s+", " ", s).strip()
  s = s.replace("\\n", " ")
  # light OCR fixes that are obvious in this extract
  s = s.replace("chæ", "chỉ").replace("vối", "với").replace("lồi", "lối")
  s = s.replace("ổ ", "ở ").replace("bổi", "bởi").replace("đỗ ", "đỡ ")
  s = s.replace("tăm tiếng", "tăm tiếng")
  return s


STAR_NAMES = [
  "Tử Vi", "Thiên Cơ", "Thiên Cô", "Thái Dương", "Vũ Khúc", "Thiên Đồng",
  "Liêm Trinh", "Thiên Phủ", "Thái Âm", "Thái Aâm", "Tham Lang", "Cự Môn",
  "Thiên Tướng", "Thiên Lương", "Thất Sát", "Phá Quân",
  "Văn Xương", "Văn Khúc", "Tả Phù", "Tả Phụ", "Hữu Bật",
  "Thiên Khôi", "Thiên Việt", "Lộc Tồn", "Lộc Toàn", "Kình Dương", "Đà La",
  "Hỏa Tinh", "Hoả Tinh", "Linh Tinh", "Hóa Lộc", "Hoá Lộc", "Hóa Quyền",
  "Hoá Quyền", "Hóa Khoa", "Hoá Khoa", "Hóa Kỵ", "Hoá Kỵ", "Hoá Kò",
  "Địa Không", "Địa Kiếp", "Thiên Mã",
]
STAR_NAMES = sorted(set(STAR_NAMES), key=len, reverse=True)


def extract_co_sao(sec_text: str, sec_abs_start: int):
  """Lines/paragraphs starting with 'Có sao ...'"""
  rules = []
  t = sec_text.replace("\r", "")
  chunks = re.split(r"(?=Có sao )", t)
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
    if len(para) < 20:
      continue

    star = None
    rest = para[len("Có sao "):]
    for sn in STAR_NAMES:
      if rest.startswith(sn):
        star = sn
        break
    if not star:
      # take until comma or first verb-ish word
      star = re.split(r"[,;]|\s+(?:ở|nhập|miếu|hãm|đắc|độc|thủ|cùng|gặp)", rest)[0]
      star = clean_line(star)[:40]

    # normalize a few OCR aliases for draft readability
    alias = {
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
    }
    star_norm = alias.get(star, star)

    loc = text.find(ch[:40], sec_abs_start)
    pg = page_of(0, loc if loc >= 0 else sec_abs_start)

    hung_kw = [
      "hãm", "xấu", "khắc", "phá", "yểu", "hung", "tai", "bệnh",
      "phản", "oán", "cô độc", "bần", "khổ", "bất",
    ]
    severity = "hung" if any(k in para.lower() for k in hung_kw) else "info"

    rules.append({
      "star": star_norm,
      "pages": pg,
      "severity": severity,
      "text": para[:520],
    })
  return rules


def extract_phu_nom(sec_text: str, sec_abs_start: int):
  items = []
  # bullet-like lines after 'Phú'
  for m in re.finditer(r"(?m)^[\-\*]?\s*(.+)$", sec_text):
    line = clean_line(m.group(1))
    if len(line) < 18:
      continue
    # verse-ish: often has poetic cadence / cung names
    if re.search(r"(cung|Cung|hội|ngộ|chiếu|phùng)", line) and not line.startswith("Có sao"):
      if "Phú" in line and "ra sao" in line:
        continue
      if line.startswith("TỬ VI") or line.startswith("====="):
        continue
      if "[[PAGE" in line:
        continue
      loc = sec_abs_start + m.start()
      pg = page_of(0, loc)
      items.append({"pages": pg, "text": line[:240]})
  # de-dupe
  seen = set()
  out = []
  for it in items:
    if it["text"] in seen:
      continue
    seen.add(it["text"])
    out.append(it)
  return out[:40]


out_lines = []
out_lines.append("# BẢN THẢO RULE — Thập nhị cung luận")
out_lines.append("")
out_lines.append("**Nguồn:** Tử Vi Đẩu Số Toàn Thư – Vũ Tài Lục dịch & bình chú")
out_lines.append("**File:** `docs/sach-tu-vi/tu-vi-dau-so-toan-thu-1772701327.pdf`")
out_lines.append("**Trạng thái:** DRAFT để đọc/duyệt — **CHƯA gắn vào app**")
out_lines.append("")
out_lines.append("## Nguyên tắc bản thảo")
out_lines.append("1. Chỉ rút câu sách có điều kiện (sao / tổ hợp) + luận.")
out_lines.append("2. Không nội suy tổ hợp sách không viết.")
out_lines.append("3. OCR/encoding PDF có lỗi nhẹ → cần bạn soát chữ trước khi chốt.")
out_lines.append("4. `severity` chỉ là nhãn tạm để đọc; khi áp dụng sẽ gắn theo đúng ngữ nghĩa câu.")
out_lines.append("")

for name, _pat in SECTION_MARKERS:
  if name not in sections:
    out_lines.append(f"## {name}")
    out_lines.append("_Chưa tách được mục trong extract._")
    out_lines.append("")
    continue

  sec = sections[name]
  abs_start = text.find(sec[:60])
  rules = extract_co_sao(sec, abs_start if abs_start >= 0 else 0)

  out_lines.append(f"## Cung {name}")
  out_lines.append("")
  out_lines.append(f"_Đoạn nguồn (rút gọn):_ trang PDF khoảng các `pages` bên dưới.")
  out_lines.append("")

  if rules:
    out_lines.append("### Rule dạng “Có sao …” (ưu tiên khớp máy)")
    out_lines.append("")
    for i, r in enumerate(rules, 1):
      out_lines.append(f"#### {name}-{i:02d} · {r['star']}")
      out_lines.append(f"- **when.palace:** `{name}`")
      out_lines.append(f"- **when.anyStars:** `[\"{r['star']}\"]`  <!-- cần chuẩn hóa tên sao khi chốt -->")
      out_lines.append(f"- **pages:** `{r['pages']}/170`")
      out_lines.append(f"- **severity(draft):** `{r['severity']}`")
      out_lines.append(f"- **text:** {r['text']}")
      out_lines.append("")
  else:
    out_lines.append("_Mục này chủ yếu ca/phú, ít câu mở đầu “Có sao …”. Xem phần phú/ca bên dưới hoặc đối chiếu nguyên PDF._")
    out_lines.append("")

  # For Mệnh, also pull a few "Nghĩa là :" prose blocks as reference notes
  if name == "MỆNH":
    out_lines.append("### Ghi chú Mệnh (ca + nghĩa là)")
    out_lines.append("Mệnh trong sách này nặng về **ca quyết theo từng chính tinh thủ Mệnh** (nam mạng), không phải bảng “Có sao …” như các cung sau.")
    out_lines.append("Khi chốt rule, nên mã hóa từng bài ca + đoạn “Nghĩa là” kèm điều kiện sao/chi rõ trong câu.")
    out_lines.append("")
    # sample first nghĩa là
    for m in re.finditer(r"Nghĩa là\s*:\s*(.+?)(?=Nam Mệnh|Trước hết|\\n=====|NHỊ |TAM |$)", sec, flags=re.S):
      sample = clean_line(m.group(1))[:700]
      out_lines.append(f"- **ref:** {sample}")
      out_lines.append("")
      break

  phu = extract_phu_nom(sec, abs_start if abs_start >= 0 else 0)
  if phu:
    out_lines.append("### Phú nôm / câu thơ (tham chiếu — cần khớp tay)")
    out_lines.append("")
    for j, p in enumerate(phu[:15], 1):
      out_lines.append(f"- **{name}-PHÚ-{j:02d}** (tr.`{p['pages']}`): {p['text']}")
    out_lines.append("")

md = "\n".join(out_lines)
out_path = Path(r"D:\Tuvi\docs\draft-rules-thap-nhi-cung-vu-tai-luc.md")
out_path.write_text(md, encoding="utf-8")
print("Wrote", out_path)
print("sections", list(sections))
for k, v in sections.items():
  print(k, "chars", len(v), "co_sao", len(extract_co_sao(v, 0)))
