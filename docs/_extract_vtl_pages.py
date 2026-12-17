# -*- coding: utf-8 -*-
from pypdf import PdfReader
from pathlib import Path

vtl = Path(r"D:\Tuvi\docs\sach-tu-vi\tu-vi-dau-so-toan-thu-1772701327.pdf")
out = Path(r"D:\Tuvi\docs\_vtl-pages-tuan-trang.txt")
r = PdfReader(str(vtl))

# VTL book page numbers in footer often match PDF page index roughly;
# dump a band around known chapters.
pages = list(range(50, 65)) + list(range(115, 140))
chunks = [f"VTL total={len(r.pages)}\n"]
for i in pages:
    if i < 1 or i > len(r.pages):
        continue
    t = r.pages[i - 1].extract_text() or ""
    chunks.append(f"\n===== PDF PAGE {i} =====\n")
    chunks.append(t)
    chunks.append("\n")

out.write_text("".join(chunks), encoding="utf-8", errors="replace")
print("wrote", out, "len", len("".join(chunks)))

# also dump QNB pages 8, 22, 31, 47 for doctrine
qnb = PdfReader(str(Path(r"D:\Tuvi\docs\sach-tu-vi\Tu Vi Dau So Toan Thu  - Quach Ngoc Boi.pdf")))
out2 = Path(r"D:\Tuvi\docs\_qnb-pages-tuan-trang.txt")
chunks2 = []
for i in [2, 4, 8, 22, 31, 47, 70, 71, 93, 116, 117]:
    t = qnb.pages[i - 1].extract_text() or ""
    chunks2.append(f"\n===== QNB PDF PAGE {i} =====\n")
    chunks2.append(t)
    chunks2.append("\n")
out2.write_text("".join(chunks2), encoding="utf-8", errors="replace")
print("wrote", out2)
