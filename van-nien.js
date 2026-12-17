/* =========================================================
   LỊCH VẠN NIÊN — kiểu tờ lịch giấy
   Tháng dương + ngày âm (cùng thuật toán lá số),
   can chi năm / tháng / ngày, hoàng đạo — hắc đạo.
========================================================= */

(() => {
  "use strict";

  const STEMS = [
    "Giáp", "Ất", "Bính", "Đinh", "Mậu",
    "Kỷ", "Canh", "Tân", "Nhâm", "Quý"
  ];
  const BRANCHES = [
    "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ",
    "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"
  ];
  const WEEKDAYS = [
    "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm",
    "Thứ sáu", "Thứ bảy", "Chủ nhật"
  ];
  const MONTH_NAMES = [
    "Tháng Một", "Tháng Hai", "Tháng Ba", "Tháng Tư",
    "Tháng Năm", "Tháng Sáu", "Tháng Bảy", "Tháng Tám",
    "Tháng Chín", "Tháng Mười", "Tháng Mười Một", "Tháng Mười Hai"
  ];

  /* Hoàng đạo theo tháng âm. Tháng 7 trùng 1, tháng 8 trùng 2, … */
  const HOANG_DAO = {
    1: [0, 1, 4, 5, 7, 10],
    2: [2, 3, 6, 7, 9, 0],
    3: [2, 4, 5, 8, 9, 11],
    4: [1, 4, 6, 7, 10, 11],
    5: [0, 1, 3, 6, 8, 9],
    6: [2, 3, 5, 8, 10, 11]
  };

  const YEAR_MIN = 1900;
  const YEAR_MAX = 2100;

  /* Phong cảnh cố định — mỗi ngày (tờ lịch) chọn 1 ảnh theo Julian day */
  const SCENES = [
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1475924156734-496f6aca89fc?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1465146633011-14f8e0781093?auto=format&fit=crop&w=1400&q=75",
    "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?auto=format&fit=crop&w=1400&q=75"
  ];

  let viewYear = 0;
  let viewMonth = 0;
  let selected = null;

  function int(n) {
    return Math.floor(n);
  }

  function mod(n, d) {
    return ((n % d) + d) % d;
  }

  function jdFromDate(dd, mm, yy) {
    const a = int((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd =
      dd +
      int((153 * m + 2) / 5) +
      365 * y +
      int(y / 4) -
      int(y / 100) +
      int(y / 400) -
      32045;
    if (jd < 2299161) {
      jd =
        dd +
        int((153 * m + 2) / 5) +
        365 * y +
        int(y / 4) -
        32083;
    }
    return jd;
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function sameDay(a, b) {
    return (
      a &&
      b &&
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  function lunarOf(date) {
    const engine = window.BirthFormEngine;
    if (!engine?.solarToLunar) return null;
    return engine.solarToLunar(
      date.getDate(),
      date.getMonth() + 1,
      date.getFullYear()
    );
  }

  function yearCanChi(lunarYear) {
    const engine = window.BirthFormEngine;
    if (engine?.getYearCanChi) {
      const pair = engine.getYearCanChi(lunarYear);
      return `${pair.stem} ${pair.branch}`;
    }
    return `${STEMS[mod(lunarYear - 4, 10)]} ${BRANCHES[mod(lunarYear - 4, 12)]}`;
  }

  function monthCanChi(lunarYear, lunarMonth) {
    const yearStem = mod(lunarYear - 4, 10);
    const start = mod((yearStem % 5) * 2 + 2, 10);
    const stem = STEMS[mod(start + lunarMonth - 1, 10)];
    const branch = BRANCHES[mod(lunarMonth + 1, 12)];
    return `${stem} ${branch}`;
  }

  function dayCanChi(date) {
    const jd = jdFromDate(
      date.getDate(),
      date.getMonth() + 1,
      date.getFullYear()
    );
    return {
      text: `${STEMS[mod(jd + 9, 10)]} ${BRANCHES[mod(jd + 1, 12)]}`,
      chi: mod(jd + 1, 12)
    };
  }

  function isHoangDao(lunarMonth, chiIndex) {
    const key = ((lunarMonth - 1) % 6) + 1;
    return HOANG_DAO[key].includes(chiIndex);
  }

  function weekdayLabel(date) {
    const mondayIndex = (date.getDay() + 6) % 7;
    return WEEKDAYS[mondayIndex];
  }

  function describe(date) {
    const lunar = lunarOf(date);
    const day = dayCanChi(date);
    if (!lunar) return null;
    const hoang = isHoangDao(lunar.month, day.chi);
    const leap = lunar.leap ? " nhuận" : "";
    return {
      date,
      lunar,
      weekday: weekdayLabel(date),
      solarText: `${weekdayLabel(date)}, ${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`,
      lunarText: `${lunar.day}/${lunar.month}${leap}/${lunar.year}`,
      yearText: yearCanChi(lunar.year),
      monthText: `${monthCanChi(lunar.year, lunar.month)}${leap}`,
      dayText: day.text,
      hoang
    };
  }

  function monthCells(year, month) {
    const first = new Date(year, month, 1);
    const lead = (first.getDay() + 6) % 7;
    const days = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < lead; i += 1) cells.push(null);
    for (let d = 1; d <= days; d += 1) {
      cells.push(new Date(year, month, d));
    }
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }

  function lunarDayLabel(lunar) {
    if (!lunar) return "";
    const leap = lunar.leap ? " nhuận" : "";
    if (lunar.day === 1) return `Mùng 1 tháng ${lunar.month}${leap}`;
    if (lunar.day < 11) return `Mùng ${lunar.day} tháng ${lunar.month}${leap}`;
    return `Ngày ${lunar.day} tháng ${lunar.month}${leap}`;
  }

  function sceneFor(date) {
    const jd = jdFromDate(
      date.getDate(),
      date.getMonth() + 1,
      date.getFullYear()
    );
    return SCENES[mod(jd, SCENES.length)];
  }

  function buildMarkup() {
    const today = new Date();
    if (!selected) {
      selected = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    }
    const info = describe(selected);
    const cells = monthCells(viewYear, viewMonth);
    const yearCanChiText = info
      ? yearCanChi(info.lunar.year)
      : yearCanChi(viewYear);

    const grid = cells
      .map((date) => {
        if (!date) return `<span class="van-nien-cell is-empty"></span>`;
        const item = describe(date);
        const lunarMark =
          item && item.lunar.day === 1
            ? `${item.lunar.day}/${item.lunar.month}${item.lunar.leap ? "n" : ""}`
            : item
              ? String(item.lunar.day)
              : "";
        const classes = ["van-nien-cell"];
        if (sameDay(date, today)) classes.push("is-today");
        if (sameDay(date, selected)) classes.push("is-selected");
        if (item?.hoang) classes.push("is-hoang");
        if (date.getDay() === 0) classes.push("is-sun");
        const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
        return `<button type="button" class="${classes.join(" ")}" data-date="${key}" aria-pressed="${sameDay(date, selected) ? "true" : "false"}">
          <span class="van-nien-solar">${date.getDate()}</span>
          <span class="van-nien-lunar">${lunarMark}</span>
        </button>`;
      })
      .join("");

    const sheet = info
      ? `<div class="van-nien-sheet">
          <div class="van-nien-sheet-weekday">${info.weekday}</div>
          <div class="van-nien-sheet-day">${selected.getDate()}</div>
          <div class="van-nien-sheet-solar">${pad(selected.getDate())}/${pad(selected.getMonth() + 1)}/${selected.getFullYear()}</div>
          <div class="van-nien-sheet-lunar">${lunarDayLabel(info.lunar)}</div>
          <div class="van-nien-sheet-meta">
            <span>Năm ${info.yearText}</span>
            <span>Tháng ${info.monthText}</span>
            <span>Ngày ${info.dayText}</span>
          </div>
          <div class="van-nien-sheet-dao ${info.hoang ? "is-hoang" : "is-hac"}">${info.hoang ? "Ngày Hoàng đạo" : "Ngày Hắc đạo"}</div>
        </div>`
      : `<div class="van-nien-sheet"><p>Chưa đổi được ngày âm.</p></div>`;

    return `
      <div class="van-nien-banner">
        <div class="van-nien-banner-top">
          <span>Lịch vạn niên</span>
          <button type="button" class="van-nien-today" data-nav="today">Hôm nay</button>
        </div>
        <div class="van-nien-banner-year">Năm ${yearCanChiText} · ${viewYear}</div>
        <div class="van-nien-nav">
          <button type="button" data-nav="prev" aria-label="Tháng trước">‹</button>
          <strong>${MONTH_NAMES[viewMonth]}</strong>
          <button type="button" data-nav="next" aria-label="Tháng sau">›</button>
        </div>
      </div>
      ${sheet}
      <div class="van-nien-month">
        <div class="van-nien-week" aria-hidden="true">
          <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span class="is-sun">CN</span>
        </div>
        <div class="van-nien-grid">${grid}</div>
      </div>
      <figure class="van-nien-scene">
        <img
          src="${sceneFor(selected)}"
          alt="Phong cảnh ngày ${pad(selected.getDate())}/${pad(selected.getMonth() + 1)}/${selected.getFullYear()}"
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
        >
        <figcaption>${pad(selected.getDate())}/${pad(selected.getMonth() + 1)}/${selected.getFullYear()}${info ? ` · ${info.dayText}` : ""}</figcaption>
      </figure>
    `;
  }

  function paintRoot(root) {
    if (!root) return;
    root.innerHTML = buildMarkup();
    const sceneImg = root.querySelector(".van-nien-scene img");
    if (sceneImg) {
      sceneImg.addEventListener(
        "error",
        () => {
          sceneImg.closest(".van-nien-scene")?.classList.add("is-fallback");
        },
        { once: true }
      );
    }
  }

  function renderTargets() {
    const home = document.getElementById("vanNien");
    const modalBody = document.getElementById("vanNienModalBody");
    const modalOpen = document.body.classList.contains("is-van-nien-modal");
    if (home) paintRoot(home);
    if (modalOpen && modalBody) paintRoot(modalBody);
  }

  function render() {
    renderTargets();
  }

  function shiftMonth(delta) {
    const next = new Date(viewYear, viewMonth + delta, 1);
    const year = next.getFullYear();
    if (year < YEAR_MIN || year > YEAR_MAX) return;
    viewYear = year;
    viewMonth = next.getMonth();
    render();
  }

  function onClick(event) {
    if (!event.target.closest(".van-nien")) return;

    const nav = event.target.closest("[data-nav]");
    if (nav) {
      const kind = nav.getAttribute("data-nav");
      if (kind === "today") {
        const today = new Date();
        viewYear = today.getFullYear();
        viewMonth = today.getMonth();
        selected = new Date(viewYear, viewMonth, today.getDate());
        render();
      } else if (kind === "prev") shiftMonth(-1);
      else if (kind === "next") shiftMonth(1);
      return;
    }
    const cell = event.target.closest("[data-date]");
    if (!cell) return;
    const [y, m, d] = cell.getAttribute("data-date").split("-").map(Number);
    selected = new Date(y, m, d);
    render();
  }

  function syncGateToday() {
    const todayLine = document.getElementById("gateToday");
    const now = new Date();
    const info = describe(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
    if (todayLine && info) {
      todayLine.textContent = `Hôm nay ${info.solarText} · âm ${info.lunarText} · ${info.dayText} · ${info.hoang ? "Hoàng đạo" : "Hắc đạo"}`;
    }
  }

  function closeModal() {
    const modal = document.getElementById("vanNienModal");
    if (!modal || modal.hidden) return;

    modal.classList.remove("is-visible");
    document.body.classList.remove("is-van-nien-modal");
    document.removeEventListener("keydown", onModalKeydown);

    const finish = () => {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
    };

    try {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        finish();
        return;
      }
    } catch (_) {}

    window.setTimeout(finish, 280);
  }

  function onModalKeydown(event) {
    if (event.key === "Escape") closeModal();
  }

  function openModal() {
    const modal = document.getElementById("vanNienModal");
    const body = document.getElementById("vanNienModalBody");
    if (!modal || !body) return;

    if (!selected) {
      const today = new Date();
      viewYear = today.getFullYear();
      viewMonth = today.getMonth();
      selected = new Date(viewYear, viewMonth, today.getDate());
    }

    document.body.classList.add("is-van-nien-modal");
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    modal.classList.remove("is-visible");
    paintRoot(body);
    document.addEventListener("keydown", onModalKeydown);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        modal.classList.add("is-visible");
      });
    });
    modal.querySelector(".van-nien-modal-close")?.focus();
  }

  function bindModalChrome() {
    const modal = document.getElementById("vanNienModal");
    if (!modal || modal.dataset.bound === "1") return;
    modal.dataset.bound = "1";
    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-van-nien]")) {
        closeModal();
      }
    });
  }

  function init() {
    const today = new Date();
    viewYear = today.getFullYear();
    viewMonth = today.getMonth();
    selected = new Date(viewYear, viewMonth, today.getDate());
    document.addEventListener("click", onClick);
    bindModalChrome();
    render();
    syncGateToday();
  }

  const HOUR_RANGES = [
    "23h–1h", "1h–3h", "3h–5h", "5h–7h",
    "7h–9h", "9h–11h", "11h–13h", "13h–15h",
    "15h–17h", "17h–19h", "19h–21h", "21h–23h"
  ];

  /* Giờ hoàng đạo theo chi ngày */
  function hoangGioByDayChi(chi) {
    const groupA = [0, 3, 6, 9]; /* Tý Mão Ngọ Dậu */
    const hours = groupA.includes(chi)
      ? [0, 1, 3, 6, 8, 9]
      : [2, 3, 5, 8, 10, 11];
    return hours.map((i) => `${BRANCHES[i]} (${HOUR_RANGES[i]})`).join(", ");
  }

  let miniDate = null;
  let miniRoot = null;

  function shiftMini(days) {
    if (!miniDate) miniDate = new Date();
    miniDate = new Date(
      miniDate.getFullYear(),
      miniDate.getMonth(),
      miniDate.getDate() + days
    );
    paintMini();
  }

  function paintMini() {
    if (!miniRoot) return;
    if (!miniDate) {
      const t = new Date();
      miniDate = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    }
    const info = describe(miniDate);
    if (!info) {
      miniRoot.innerHTML =
        `<div class="kd-mini-cal-card"><p class="kd-mini-empty">Chưa đổi được lịch âm.</p></div>`;
      return;
    }
    const dayChi = dayCanChi(miniDate).chi;
    const gio = hoangGioByDayChi(dayChi);
    miniRoot.innerHTML = `
      <div class="kd-mini-cal-card">
        <header class="kd-mini-cal-head">Âm lịch – Dương lịch</header>
        <div class="kd-mini-cal-nav">
          <span class="kd-mini-cal-today-label">Hôm nay:</span>
          <div class="kd-mini-cal-nav-row">
            <button type="button" class="kd-mini-nav-btn" data-mini-nav="-1" aria-label="Ngày trước">‹</button>
            <strong>${info.solarText}</strong>
            <button type="button" class="kd-mini-nav-btn" data-mini-nav="1" aria-label="Ngày sau">›</button>
          </div>
        </div>
        <div class="kd-mini-cal-body">
          <div class="kd-mini-seal" aria-hidden="true">
            <span class="kd-mini-seal-month">Tháng ${info.lunar.month}${info.lunar.leap ? "n" : ""}</span>
            <span class="kd-mini-seal-day">${info.lunar.day}</span>
          </div>
          <p class="kd-mini-canchi">Ngày: <strong>${info.dayText}</strong>, tháng: <strong>${info.monthText}</strong></p>
        </div>
        <div class="kd-mini-gio">
          <strong>Giờ Hoàng Đạo (Giờ tốt):</strong>
          <p>${gio}</p>
        </div>
      </div>`;
  }

  function onMiniClick(e) {
    const btn = e.target.closest("[data-mini-nav]");
    if (!btn || !miniRoot?.contains(btn)) return;
    const step = Number(btn.getAttribute("data-mini-nav") || 0);
    if (!step) return;
    shiftMini(step);
  }

  function mountMini(el) {
    if (!el) return;
    miniRoot = el;
    el.hidden = false;
    if (el.dataset.miniBound !== "1") {
      el.dataset.miniBound = "1";
      el.addEventListener("click", onMiniClick);
    }
    const t = new Date();
    miniDate = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    paintMini();
  }

  function unmountMini() {
    if (!miniRoot) return;
    miniRoot.hidden = true;
    miniRoot.innerHTML = "";
  }

  window.VanNien = {
    openModal,
    closeModal,
    render,
    mountMini,
    unmountMini
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
