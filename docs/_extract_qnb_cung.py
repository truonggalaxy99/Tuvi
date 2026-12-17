# -*- coding: utf-8 -*-
from pathlib import Path
import re
from pypdf import PdfReader

ROOT = Path(r"D:\Tuvi\docs")
OUT = ROOT / "_cung-sources"
OUT.mkdir(exist_ok=True)

reader = PdfReader(str(ROOT / "sach-tu-vi" / "Tu Vi Dau So Toan Thu  - Quach Ngoc Boi.pdf"))


def collapse_vi_spaces(s: str) -> str:
    # Join letter-space-letter runs typical of this PDF extract
    prev = None
    while prev != s:
        prev = s
        s = re.sub(r"([A-Za-zÀ-ỹĂÂÊÔƠƯăâêôơưÁÀẢÃẠÉÈẺẼẸÍÌỈĨỊÓÒỎÕỌÚÙỦŨỤÝỲỶỸỴĐáàảãạéèẻẽẹíìỉĩịóòỏõọúùủũụýỳỷỹỵđ])\s+(?=[A-Za-zÀ-ỹĂÂÊÔƠƯăâêôơưÁÀẢÃẠÉÈẺẼẸÍÌỈĨỊÓÒỎÕỌÚÙỦŨỤÝỲỶỸỴĐáàảãạéèẻẽẹíìỉĩịóòỏõọúùủũụýỳỷỹỵđ])", r"\1", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()


palace_alias = {
    "THIÊN DI": [r"Thiên\s*Di", r"Thiên\s*di"],
    "QUAN LỘC": [r"Quan\s*Lộc", r"Quan\s*lộc", r"Quan\s*cung"],
    "TÀI BẠCH": [r"Tài\s*Bạch", r"Tài\s*bạch", r"Tài\s*cung"],
    "PHU THÊ": [r"Phu\s*Thê", r"Phu\s*thê", r"Thê\s*cung", r"Phu\s*cung"],
    "PHÚC ĐỨC": [r"Phúc\s*Đức", r"Phúc\s*đức"],
    "PHỤ MẪU": [r"Phụ\s*Mẫu", r"Phụ\s*mẫu", r"Tướng\s*Mạo"],
    "NÔ BỘC": [r"Nô\s*Bộc", r"Nô\s*bộc"],
    "ĐIỀN TRẠCH": [r"Điền\s*Trạch", r"Điền\s*trạch"],
    "TẬT ÁCH": [r"Tật\s*Ách", r"Tật\s*ách", r"Ách\s*cung"],
    "HUYNH ĐỆ": [r"Huynh\s*Đệ", r"Huynh\s*đệ"],
    "TỬ TỨC": [r"Tử\s*Tức", r"Tử\s*tức"],
}

buckets = {k: [] for k in palace_alias}
for i, page in enumerate(reader.pages):
    raw = page.extract_text() or ""
    collapsed = collapse_vi_spaces(raw)
    for palace, pats in palace_alias.items():
        if not any(re.search(p, collapsed, flags=re.I) for p in pats):
            continue
        for para in re.split(r"(?<=[.)])\s+|\n", collapsed):
            p = para.strip()
            if len(p) < 45:
                continue
            if any(re.search(pat, p, flags=re.I) for pat in pats):
                buckets[palace].append(f"[p{i+1}] {p[:550]}")

for palace, items in buckets.items():
    seen = set()
    uniq = []
    for it in items:
        key = re.sub(r"\s+", "", it[6:140])
        if key in seen:
            continue
        seen.add(key)
        uniq.append(it)
    out = OUT / f"qnb-{palace.replace(' ', '-')}.txt"
    out.write_text("\n\n".join(uniq[:100]), encoding="utf-8")
    print(palace, len(uniq))
