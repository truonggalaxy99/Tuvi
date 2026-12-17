# -*- coding: utf-8 -*-
"""Extract clean VTL sections + QNB palace-tagged lines for 11 cung."""
from pathlib import Path
import re
from pypdf import PdfReader

ROOT = Path(r"D:\Tuvi\docs")
OUT = ROOT / "_cung-sources"
OUT.mkdir(exist_ok=True)

# ---- VTL ----
uni = (ROOT / "_raw-vtl-thap-nhi-cung-unicode.txt").read_text(encoding="utf-8")
parts = re.split(r"\\n===== PAGE (\d+) =====\\n", uni)
pages = {}
for i in range(1, len(parts), 2):
    pages[int(parts[i])] = parts[i + 1]
text = "".join(f"\n[[PAGE:{n}]]\n{pages[n]}" for n in sorted(pages))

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

reps = [
    ("chæ", "chỉ"), ("vối", "với"), ("lồi", "lối"), ("bò ", "bị "), ("Bò ", "Bị "),
    ("thò ", "thị "), ("mối ", "mới "), ("tónh", "tĩnh"), ("trộ", "trợ"),
    ("lốn", "lớn"), ("sộ", "sợ"), ("đồi ", "đời "), ("hôn ", "hơn "),
    ("Aâm", "Âm"), ("Hoả", "Hỏa"), ("Hoá", "Hóa"), ("Kò", "Kỵ"),
    ("miếu đòa", "miếu địa"), ("hãm đòa", "hãm địa"), ("đòa", "địa"),
    ("quí", "quý"), ("toạ", "tọa"), ("ngọai", "ngoại"), ("phù trộ", "phù trợ"),
    ("Đòa", "Địa"), ("Thiên Cô", "Thiên Cơ"), ("bất toaị", "bất toại"),
]


def clean(s: str) -> str:
    s = re.sub(r"\s+", " ", s)
    for a, b in reps:
        s = s.replace(a, b)
    return s.strip()


starts = []
for name, pat in SECTION_MARKERS:
    m = re.search(pat, text, flags=re.I)
    if not m:
        raise SystemExit(f"missing {name}")
    starts.append((m.start(), name))
starts.sort()

for i, (pos, name) in enumerate(starts):
    end = starts[i + 1][0] if i + 1 < len(starts) else len(text)
    chunk = text[pos:end]
    cut = re.search(r"Đã nói số mệnh tất phải nói vận hạn", chunk)
    if cut:
        chunk = chunk[: cut.start()]
    # keep page markers, clean lines
    lines = []
    for line in chunk.splitlines():
        if line.startswith("[[PAGE:"):
            lines.append(line)
            continue
        if line.startswith("TỬ VI ĐẨU") or re.fullmatch(r"\d+", line.strip()):
            continue
        c = clean(line)
        if c:
            lines.append(c)
    out = OUT / f"vtl-{name.replace(' ', '-')}.txt"
    out.write_text("\n".join(lines), encoding="utf-8")
    print("VTL", name, "chars", out.stat().st_size)

# ---- QNB ----
qnb_pdf = ROOT / "sach-tu-vi" / "Tu Vi Dau So Toan Thu  - Quach Ngoc Boi.pdf"
reader = PdfReader(str(qnb_pdf))
palace_alias = {
    "THIÊN DI": ["Thiên Di", "Thiên di"],
    "QUAN LỘC": ["Quan Lộc", "Quan lộc"],
    "TÀI BẠCH": ["Tài Bạch", "Tài bạch"],
    "PHU THÊ": ["Phu Thê", "Phu thê", "Thê cung", "Phu cung"],
    "PHÚC ĐỨC": ["Phúc Đức", "Phúc đức"],
    "PHỤ MẪU": ["Phụ Mẫu", "Phụ mẫu", "Tướng Mạo"],
    "NÔ BỘC": ["Nô Bộc", "Nô bộc"],
    "ĐIỀN TRẠCH": ["Điền Trạch", "Điền trạch", "Điền"],
    "TẬT ÁCH": ["Tật Ách", "Tật ách", "Ách cung"],
    "HUYNH ĐỆ": ["Huynh Đệ", "Huynh đệ", "Bào"],
    "TỬ TỨC": ["Tử Tức", "Tử tức"],
}
buckets = {k: [] for k in palace_alias}
for i, page in enumerate(reader.pages):
    raw = page.extract_text() or ""
    # normalize spaced VN a bit
    t = re.sub(r"(?<=\w) (?=\w)", "", raw)  # aggressive - may break; keep also raw
    for palace, aliases in palace_alias.items():
        if not any(a in raw or a in t for a in aliases):
            continue
        # keep paragraphs containing alias
        for para in re.split(r"\n\s*\n|\n", raw):
            p = clean(para)
            if len(p) < 40:
                continue
            if any(a.replace(" ", "") in p.replace(" ", "") or a in p for a in aliases):
                buckets[palace].append(f"[p{i+1}] {p[:500]}")

for palace, items in buckets.items():
    # unique
    seen = set()
    uniq = []
    for it in items:
        key = it[8:120]
        if key in seen:
            continue
        seen.add(key)
        uniq.append(it)
    out = OUT / f"qnb-{palace.replace(' ', '-')}.txt"
    out.write_text("\n\n".join(uniq[:80]), encoding="utf-8")
    print("QNB", palace, "items", len(uniq), "kept", min(len(uniq), 80))

print("done", OUT)
