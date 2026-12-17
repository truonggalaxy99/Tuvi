# -*- coding: utf-8 -*-
"""Assemble 11-cung full synth rules (Mệnh-parity) into knowledge/cung-vtl-synth-rules.js."""
from __future__ import annotations

from pathlib import Path
import importlib.util
import json
from collections import defaultdict

ROOT = Path(r"D:\Tuvi")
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

rules_by_palace = defaultdict(list)


def add(rid, pages, text, severity="info", anyStars=None, allGroups=None,
        branches=None, requireHam=False, gender=None, source="VTL",
        tuanOnMenh=False, trietOnMenh=False, anyVoidOnMenh=False,
        trangSinh=None, scope=None, voChinhDieu=False, thanDong=None,
        requireMieuVuong=False, anyNhanCung=False, nhanCungStars=None,
        giapAnyStars=None, giapSplitPairs=None, anyStarsTptc=None,
        palace=None):
    """Infer palace from id prefix if not given."""
    if palace is None:
        prefix = str(rid).split("-", 1)[0]
        inv = {v: k for k, v in CODE.items()}
        palace = inv.get(prefix)
        if palace is None:
            raise ValueError(f"Cannot infer palace for id={rid}")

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

    rules_by_palace[palace].append({
        "id": rid,
        "pages": pages,
        "source": source,
        "when": when,
        "requireHam": requireHam,
        "severity": severity,
        "text": text,
    })


def load_register(path: Path):
    spec = importlib.util.spec_from_file_location(path.stem, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    if not hasattr(mod, "register"):
        raise SystemExit(f"{path} missing register(add)")
    mod.register(add)
    return mod


parts = [
    ROOT / "docs" / "_cung_rules_part1.py",
    ROOT / "docs" / "_cung_rules_part2.py",
    ROOT / "docs" / "_cung_rules_part3.py",
]

missing = [p for p in parts if not p.exists()]
if missing:
    raise SystemExit("Missing parts: " + ", ".join(str(p) for p in missing))

for p in parts:
    load_register(p)
    print("loaded", p.name)

# validate
counts = {}
errors = []
for palace in PALACES:
    rs = rules_by_palace.get(palace, [])
    counts[palace] = len(rs)
    if len(rs) < 40:
        errors.append(f"{palace}: only {len(rs)} rules (<40)")
    ids = [r["id"] for r in rs]
    if len(ids) != len(set(ids)):
        errors.append(f"{palace}: duplicate ids")
    for r in rs:
        if not r["text"] or len(r["text"]) < 20:
            errors.append(f"{palace}: short text {r['id']}")
        if any(bad in r["text"] for bad in ("chæ", "vối", "đòa", "Aâm", "Hoả Tinh thủ")):
            errors.append(f"{palace}: OCR residue in {r['id']}")

if errors:
    print("VALIDATION WARNINGS:")
    for e in errors:
        print(" -", e)

BY_PALACE = {}
NOTES = {
    "THIÊN DI": "Xuất ngoại / giao tế bên ngoài — VTL Có sao + phú nôm + QNB then.",
    "QUAN LỘC": "Công danh / chức vị — VTL + QNB then.",
    "TÀI BẠCH": "Tiền bạc / của cải — VTL + QNB then.",
    "PHU THÊ": "Hôn nhân / duyên đôi — VTL + QNB then.",
    "PHÚC ĐỨC": "Phúc thọ / hưởng thụ — VTL + QNB then.",
    "PHỤ MẪU": "Cha mẹ / ân dưỡng — VTL + QNB then.",
    "NÔ BỘC": "Bạn bè / thuộc hạ — VTL + QNB then.",
    "ĐIỀN TRẠCH": "Nhà cửa / đất đai — VTL + QNB then.",
    "TẬT ÁCH": "Bệnh tật / tai nạn — VTL + QNB then.",
    "HUYNH ĐỆ": "Anh em — ưu tiên phú nôm (VTL: Toàn Thư mỏng) + lớp then đủ.",
    "TỬ TỨC": "Con cái — ưu tiên phú nôm + lớp then đủ.",
}

for palace in PALACES:
    BY_PALACE[palace] = {
        "note": NOTES[palace],
        "rules": rules_by_palace[palace],
    }

payload = {
    "SOURCE": {
        "book": "Vũ Tài Lục + Quách Ngọc Bội (Toàn Thư)",
        "files": [
            "tu-vi-dau-so-toan-thu-1772701327.pdf",
            "Tu Vi Dau So Toan Thu  - Quach Ngoc Boi.pdf",
        ],
        "section": "11 cung ngoài Mệnh — đủ lớp then như Mệnh",
        "note": "Viết lại theo ý sách (VTL Thập nhị cung + QNB phú then). Không trích OCR thô. Không gồm vận hạn.",
    },
    "BY_PALACE": BY_PALACE,
    "HOA_GIAI": {
        "available": False,
        "text": "Hai nguồn không nêu quy trình hóa giải cụ thể cho từng cung. Không bịa cách giải hạn.",
    },
    "COVERAGE": {
        "status": "complete-11-cung-static-menh-parity",
        "palaces": PALACES,
        "counts": counts,
        "layers": [
            "chinh_tinh", "tam_phuong_tu_chinh", "tuan_triet_khong_vong",
            "vong_trang_sinh", "dac_ham", "cung_giap", "vo_chinh_dieu",
            "than_dong_cung", "phu_nom", "qnb_then",
        ],
        "excluded": [
            "Cung Mệnh (MenhVtlSynthRules)",
            "Chương vận hạn / đại tiểu hạn chi tiết",
        ],
        "note": "11 cung đạt parity lớp then với Mệnh: VTL+QNB, TPTC, Tuần/Triệt, Tràng Sinh, đắc/hãm, giáp, VCD, Thân. Không gồm vận hạn.",
    },
}

js = f"""/* =========================================================
   11 CUNG NGOÀI MỆNH — FULL SYNTH (parity Mệnh)
   Vũ Tài Lục Thập nhị cung + Quách Ngọc Bội phú then
   Viết lại theo ý sách, không trích OCR thô.
========================================================= */

(() => {{
  "use strict";

  window.CungVtlSynthRules = {json.dumps(payload, ensure_ascii=False, indent=2)};

}})();
"""
OUT.write_text(js, encoding="utf-8")
print("wrote", OUT, "bytes", OUT.stat().st_size)
print("counts", counts)
print("total", sum(counts.values()))
