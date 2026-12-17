# -*- coding: utf-8 -*-
from pypdf import PdfReader
from pathlib import Path

vtl = Path(r"D:\Tuvi\docs\sach-tu-vi\tu-vi-dau-so-toan-thu-1772701327.pdf")
qnb = Path(r"D:\Tuvi\docs\sach-tu-vi\Tu Vi Dau So Toan Thu  - Quach Ngoc Boi.pdf")
out = Path(r"D:\Tuvi\docs\_tuan-trang-extract.txt")

keys = [
    "Tuần", "Triệt", "tràng sinh", "Tràng Sinh", "Không Vong",
    "Đế Vượng", "Mộ", "Tuyệt", "Quan Đới", "Lâm Quan", "Mộc Dục",
]

chunks = []

for label, path in [("VTL", vtl), ("QNB", qnb)]:
    r = PdfReader(str(path))
    chunks.append(f"===== {label} pages={len(r.pages)} =====\n")
    hits = []
    for i, p in enumerate(r.pages):
        try:
            t = p.extract_text() or ""
        except Exception:
            continue
        matched = [k for k in keys if k in t]
        if not matched:
            continue
        # Prefer pages with Tuần/Triệt or vòng tràng sinh discussion density
        score = sum(t.count(k) for k in matched)
        if score < 1:
            continue
        interesting = any(
            k in matched
            for k in ["Tuần", "Triệt", "tràng sinh", "Tràng Sinh", "Không Vong"]
        )
        if not interesting and score < 3:
            continue
        hits.append((i + 1, matched, score, t))
    hits.sort(key=lambda x: (-x[2], x[0]))
    chunks.append(f"--- {label} hit pages: {[(h[0], h[1], h[2]) for h in hits[:60]]}\n")
    for page, matched, score, t in hits[:25]:
        chunks.append(f"\n===== {label} PAGE {page} score={score} keys={matched} =====\n")
        chunks.append(t)
        chunks.append("\n")

out.write_text("".join(chunks), encoding="utf-8")
print("wrote", out, "bytes", out.stat().st_size)
