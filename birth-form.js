/* =========================================================
   BIRTH-FORM.JS

   FORM NHẬP THÔNG TIN SINH

   - Dương lịch / Âm lịch
   - Ngày / Tháng / Năm
   - Giờ sinh 24h
   - Nam / Nữ
   - Tháng nhuận

   App tự:
   - đổi Dương <-> Âm
   - tính Can Chi năm
   - đổi giờ thật -> Địa Chi giờ
   - đồng bộ vào engine lá số
========================================================= */

(() => {
  "use strict";


  /* =====================================================
     1. CẤU HÌNH
  ===================================================== */

  const TIME_ZONE = 7;

  const STEMS = [
    "Giáp",
    "Ất",
    "Bính",
    "Đinh",
    "Mậu",
    "Kỷ",
    "Canh",
    "Tân",
    "Nhâm",
    "Quý"
  ];

  const BRANCHES = [
    "Tý",
    "Sửu",
    "Dần",
    "Mão",
    "Thìn",
    "Tỵ",
    "Ngọ",
    "Mùi",
    "Thân",
    "Dậu",
    "Tuất",
    "Hợi"
  ];


  /* =====================================================
     2. HELPERS
  ===================================================== */

  const int =
    value =>
      Math.floor(value);


  function mod(
    number,
    divisor
  ) {

    return (
      (
        number %
        divisor
      ) +
      divisor
    ) %
    divisor;

  }


  function pad2(
    value
  ) {

    return String(
      value
    ).padStart(
      2,
      "0"
    );

  }


  /* =====================================================
     3. JULIAN DAY
  ===================================================== */

  function jdFromDate(
    dd,
    mm,
    yy
  ) {

    const a =
      int(
        (14 - mm) /
        12
      );


    const y =
      yy +
      4800 -
      a;


    const m =
      mm +
      12 * a -
      3;


    let jd =
      dd +
      int(
        (
          153 * m +
          2
        ) /
        5
      ) +
      365 * y +
      int(y / 4) -
      int(y / 100) +
      int(y / 400) -
      32045;


    if (
      jd <
      2299161
    ) {

      jd =
        dd +
        int(
          (
            153 * m +
            2
          ) /
          5
        ) +
        365 * y +
        int(y / 4) -
        32083;

    }


    return jd;

  }


  function jdToDate(
    jd
  ) {

    let b;
    let c;


    if (
      jd >
      2299160
    ) {

      const a =
        jd +
        32044;


      b =
        int(
          (
            4 * a +
            3
          ) /
          146097
        );


      c =
        a -
        int(
          b *
          146097 /
          4
        );

    }

    else {

      b = 0;

      c =
        jd +
        32082;

    }


    const d =
      int(
        (
          4 * c +
          3
        ) /
        1461
      );


    const e =
      c -
      int(
        1461 *
        d /
        4
      );


    const m =
      int(
        (
          5 * e +
          2
        ) /
        153
      );


    const day =
      e -
      int(
        (
          153 * m +
          2
        ) /
        5
      ) +
      1;


    const month =
      m +
      3 -
      12 *
      int(
        m / 10
      );


    const year =
      b * 100 +
      d -
      4800 +
      int(
        m / 10
      );


    return [
      day,
      month,
      year
    ];

  }


  /* =====================================================
     4. TRĂNG MỚI
  ===================================================== */

  function newMoon(
    k
  ) {

    const T =
      k /
      1236.85;

    const T2 =
      T * T;

    const T3 =
      T2 * T;

    const dr =
      Math.PI /
      180;


    let jd1 =
      2415020.75933 +
      29.53058868 * k +
      0.0001178 * T2 -
      0.000000155 * T3;


    jd1 +=
      0.00033 *
      Math.sin(
        (
          166.56 +
          132.87 * T -
          0.009173 * T2
        ) *
        dr
      );


    const M =
      359.2242 +
      29.10535608 * k -
      0.0000333 * T2 -
      0.00000347 * T3;


    const Mpr =
      306.0253 +
      385.81691806 * k +
      0.0107306 * T2 +
      0.00001236 * T3;


    const F =
      21.2964 +
      390.67050646 * k -
      0.0016528 * T2 -
      0.00000239 * T3;


    let C1 =
      (
        0.1734 -
        0.000393 * T
      ) *
      Math.sin(
        M * dr
      );


    C1 +=
      0.0021 *
      Math.sin(
        2 * M * dr
      );


    C1 -=
      0.4068 *
      Math.sin(
        Mpr * dr
      );


    C1 +=
      0.0161 *
      Math.sin(
        2 * Mpr * dr
      );


    C1 -=
      0.0004 *
      Math.sin(
        3 * Mpr * dr
      );


    C1 +=
      0.0104 *
      Math.sin(
        2 * F * dr
      );


    C1 -=
      0.0051 *
      Math.sin(
        (
          M +
          Mpr
        ) *
        dr
      );


    C1 -=
      0.0074 *
      Math.sin(
        (
          M -
          Mpr
        ) *
        dr
      );


    C1 +=
      0.0004 *
      Math.sin(
        (
          2 * F +
          M
        ) *
        dr
      );


    C1 -=
      0.0004 *
      Math.sin(
        (
          2 * F -
          M
        ) *
        dr
      );


    C1 -=
      0.0006 *
      Math.sin(
        (
          2 * F +
          Mpr
        ) *
        dr
      );


    C1 +=
      0.0010 *
      Math.sin(
        (
          2 * F -
          Mpr
        ) *
        dr
      );


    C1 +=
      0.0005 *
      Math.sin(
        (
          2 * Mpr +
          M
        ) *
        dr
      );


    let deltaT;


    if (
      T <
      -11
    ) {

      deltaT =
        0.001 +
        0.000839 * T +
        0.0002261 * T2 -
        0.00000845 * T3 -
        0.000000081 *
        T *
        T3;

    }

    else {

      deltaT =
        -0.000278 +
        0.000265 * T +
        0.000262 * T2;

    }


    return (
      jd1 +
      C1 -
      deltaT
    );

  }


  function getNewMoonDay(
    k,
    timeZone
  ) {

    return int(
      newMoon(k) +
      0.5 +
      timeZone /
      24
    );

  }


  /* =====================================================
     5. KINH ĐỘ MẶT TRỜI
  ===================================================== */

  function sunLongitude(
    jdn
  ) {

    const T =
      (
        jdn -
        2451545.0
      ) /
      36525;


    const T2 =
      T * T;


    const dr =
      Math.PI /
      180;


    const M =
      357.52910 +
      35999.05030 * T -
      0.0001559 * T2 -
      0.00000048 *
      T *
      T2;


    const L0 =
      280.46645 +
      36000.76983 * T +
      0.0003032 * T2;


    let DL =
      (
        1.914600 -
        0.004817 * T -
        0.000014 * T2
      ) *
      Math.sin(
        dr * M
      );


    DL +=
      (
        0.019993 -
        0.000101 * T
      ) *
      Math.sin(
        2 *
        dr *
        M
      );


    DL +=
      0.000290 *
      Math.sin(
        3 *
        dr *
        M
      );


    let L =
      (
        L0 +
        DL
      ) *
      dr;


    L -=
      Math.PI *
      2 *
      int(
        L /
        (
          Math.PI *
          2
        )
      );


    return L;

  }


  function getSunLongitude(
    dayNumber,
    timeZone
  ) {

    return int(
      sunLongitude(
        dayNumber -
        0.5 -
        timeZone /
        24
      ) /
      Math.PI *
      6
    );

  }


  /* =====================================================
     6. THÁNG 11 ÂM
  ===================================================== */

  function getLunarMonth11(
    year,
    timeZone
  ) {

    const off =
      jdFromDate(
        31,
        12,
        year
      ) -
      2415021;


    const k =
      int(
        off /
        29.530588853
      );


    let nm =
      getNewMoonDay(
        k,
        timeZone
      );


    if (
      getSunLongitude(
        nm,
        timeZone
      ) >= 9
    ) {

      nm =
        getNewMoonDay(
          k - 1,
          timeZone
        );

    }


    return nm;

  }


  /* =====================================================
     7. THÁNG NHUẬN
  ===================================================== */

  function getLeapMonthOffset(
    a11,
    timeZone
  ) {

    const k =
      int(
        0.5 +
        (
          a11 -
          2415021.076998695
        ) /
        29.530588853
      );


    let last = 0;
    let i = 1;


    let arc =
      getSunLongitude(
        getNewMoonDay(
          k + i,
          timeZone
        ),
        timeZone
      );


    do {

      last =
        arc;

      i++;


      arc =
        getSunLongitude(
          getNewMoonDay(
            k + i,
            timeZone
          ),
          timeZone
        );

    }
    while (
      arc !== last &&
      i < 14
    );


    return (
      i - 1
    );

  }


  /* =====================================================
     8. DƯƠNG → ÂM
  ===================================================== */

  function solarToLunar(
    day,
    month,
    year,
    timeZone = TIME_ZONE
  ) {

    const dayNumber =
      jdFromDate(
        day,
        month,
        year
      );


    const k =
      int(
        (
          dayNumber -
          2415021.076998695
        ) /
        29.530588853
      );


    let monthStart =
      getNewMoonDay(
        k + 1,
        timeZone
      );


    if (
      monthStart >
      dayNumber
    ) {

      monthStart =
        getNewMoonDay(
          k,
          timeZone
        );

    }


    let a11 =
      getLunarMonth11(
        year,
        timeZone
      );


    let b11 =
      a11;


    let lunarYear;


    if (
      a11 >=
      monthStart
    ) {

      lunarYear =
        year;


      a11 =
        getLunarMonth11(
          year - 1,
          timeZone
        );

    }

    else {

      lunarYear =
        year + 1;


      b11 =
        getLunarMonth11(
          year + 1,
          timeZone
        );

    }


    const lunarDay =
      dayNumber -
      monthStart +
      1;


    const diff =
      int(
        (
          monthStart -
          a11
        ) /
        29
      );


    let lunarLeap =
      0;


    let lunarMonth =
      diff +
      11;


    if (
      b11 -
      a11 >
      365
    ) {

      const leapMonthDiff =
        getLeapMonthOffset(
          a11,
          timeZone
        );


      if (
        diff >=
        leapMonthDiff
      ) {

        lunarMonth =
          diff +
          10;


        if (
          diff ===
          leapMonthDiff
        ) {

          lunarLeap =
            1;

        }

      }

    }


    if (
      lunarMonth >
      12
    ) {

      lunarMonth -=
        12;

    }


    if (
      lunarMonth >= 11 &&
      diff < 4
    ) {

      lunarYear -=
        1;

    }


    return {

      day:
        lunarDay,

      month:
        lunarMonth,

      year:
        lunarYear,

      leap:
        lunarLeap === 1

    };

  }


  /* =====================================================
     9. ÂM → DƯƠNG
  ===================================================== */

  function lunarToSolar(
    lunarDay,
    lunarMonth,
    lunarYear,
    lunarLeap = false,
    timeZone = TIME_ZONE
  ) {

    let a11;
    let b11;


    if (
      lunarMonth <
      11
    ) {

      a11 =
        getLunarMonth11(
          lunarYear - 1,
          timeZone
        );


      b11 =
        getLunarMonth11(
          lunarYear,
          timeZone
        );

    }

    else {

      a11 =
        getLunarMonth11(
          lunarYear,
          timeZone
        );


      b11 =
        getLunarMonth11(
          lunarYear + 1,
          timeZone
        );

    }


    const k =
      int(
        0.5 +
        (
          a11 -
          2415021.076998695
        ) /
        29.530588853
      );


    let off =
      lunarMonth -
      11;


    if (
      off < 0
    ) {

      off +=
        12;

    }


    if (
      b11 -
      a11 >
      365
    ) {

      const leapOff =
        getLeapMonthOffset(
          a11,
          timeZone
        );


      let leapMonth =
        leapOff -
        2;


      if (
        leapMonth < 0
      ) {

        leapMonth +=
          12;

      }


      if (
        lunarLeap &&
        lunarMonth !==
        leapMonth
      ) {

        return null;

      }


      if (
        lunarLeap ||
        off >=
        leapOff
      ) {

        off +=
          1;

      }

    }

    else if (
      lunarLeap
    ) {

      return null;

    }


    const monthStart =
      getNewMoonDay(
        k + off,
        timeZone
      );


    const [
      day,
      month,
      year
    ] =
      jdToDate(
        monthStart +
        lunarDay -
        1
      );


    return {
      day,
      month,
      year
    };

  }


  /* =====================================================
     10. CAN CHI NĂM
  ===================================================== */

  function getYearCanChi(
    lunarYear
  ) {

    return {

      stem:
        STEMS[
          mod(
            lunarYear - 4,
            10
          )
        ],

      branch:
        BRANCHES[
          mod(
            lunarYear - 4,
            12
          )
        ]

    };

  }


  /* =====================================================
     11. GIỜ THẬT → ĐỊA CHI GIỜ
  ===================================================== */

  function timeToBranch(
    timeValue
  ) {

    let hour;


    if (
      timeValue &&
      typeof timeValue ===
      "object"
    ) {

      hour =
        Number(
          timeValue.hour ??
          timeValue.hours ??
          timeValue.h
        );

    }

    else if (
      typeof timeValue ===
      "number"
    ) {

      hour =
        timeValue;

    }

    else {

      hour =
        Number(
          String(
            timeValue ||
            "00:00"
          )
            .split(":")[0]
        );

    }


    if (
      !Number.isFinite(
        hour
      )
    ) {

      return "Tý";

    }


    hour =
      mod(
        Math.floor(
          hour
        ),
        24
      );


    const index =
      int(
        (
          (
            hour + 1
          ) %
          24
        ) /
        2
      );


    return (
      BRANCHES[
        index
      ] ||
      "Tý"
    );

  }


  /* =====================================================
     12. KIỂM TRA NGÀY DƯƠNG
  ===================================================== */

  function isValidSolarDate(
    day,
    month,
    year
  ) {

    const date =
      new Date(
        year,
        month - 1,
        day
      );


    return (
      date.getFullYear() === year
      &&
      date.getMonth() ===
        month - 1
      &&
      date.getDate() === day
    );

  }


  /* =====================================================
     13. GIỜ 24H
  ===================================================== */

  function buildNumberOptions(
    min,
    max,
    selected
  ) {

    let html = "";


    for (
      let value = min;
      value <= max;
      value++
    ) {

      html += `
        <option
          value="${value}"
          ${
            value === selected
              ? "selected"
              : ""
          }
        >
          ${pad2(value)}
        </option>
      `;

    }


    return html;

  }


  function getBirthTime24() {

    const hour =
      Number(
        document.getElementById(
          "birthInputHour24"
        )?.value ?? 12
      );


    const minute =
      Number(
        document.getElementById(
          "birthInputMinute24"
        )?.value ?? 0
      );


    return `${
      pad2(hour)
    }:${
      pad2(minute)
    }`;

  }


  function syncLegacyTimeInput() {

    const input =
      document.getElementById(
        "birthInputTime"
      );


    if (input) {

      input.value =
        getBirthTime24();

    }

  }


  /* =====================================================
     14. GÁN VALUE VÀO ENGINE
  ===================================================== */

  function setEngineValue(
    id,
    value,
    options = {}
  ) {

    const element =
      document.getElementById(
        id
      );


    if (!element) {
      return false;
    }


    const next =
      String(value);


    const changed =
      element.value !==
      next;


    element.value =
      next;


    if (
      options.emitChange &&
      changed
    ) {

      element.dispatchEvent(
        new Event(
          "change",
          {
            bubbles: true
          }
        )
      );

    }


    return true;

  }


  function syncGenderToEngine(
    gender,
    options = {}
  ) {

    const next =
      gender === "Nữ"
        ? "Nữ"
        : "Nam";


    const radio =
      document.querySelector(
        `input[name="birthGender"][value="${next}"]`
      );


    if (
      radio &&
      !radio.checked
    ) {

      radio.checked =
        true;

    }


    if (
      window.birthChartState
    ) {

      window.birthChartState.gender =
        next;

    }


    return setEngineValue(
      "gender",
      next,
      options
    );

  }


  /* =====================================================
     15. ĐẨY DỮ LIỆU VÀO LÁ SỐ
  ===================================================== */

  function applyBirthData(
    lunar,
    solar,
    time,
    gender,
    extra = {}
  ) {

    const canChi =
      getYearCanChi(
        lunar.year
      );


    const hourBranch =
      timeToBranch(
        time
      );


    /*
       Tháng nhuận an theo đúng số tháng đó.
       Ngày 16 tháng 4 nhuận vẫn là tháng 4.
    */

    const chartLunarMonth =
      Number(
        lunar.month
      );


    const npaLeapShift =
      false;


    /*
       Gán toàn bộ dữ liệu trước.
    */

    setEngineValue(
      "yearStem",
      canChi.stem
    );


    setEngineValue(
      "yearBranch",
      canChi.branch
    );


    setEngineValue(
      "lunarMonth",
      chartLunarMonth
    );


    setEngineValue(
      "lunarDay",
      lunar.day
    );


    setEngineValue(
      "birthHour",
      hourBranch
    );


    syncGenderToEngine(
      gender
    );


    /*
       Sau đó dựng lại lá số gốc đúng 1 lần.
    */

    if (
      typeof calculateMenhThan ===
      "function"
    ) {

      calculateMenhThan();

    }

    else {

      if (
        typeof calculateChart ===
        "function"
      ) {

        calculateChart();

      }


      if (
        typeof decoratePalaceMeta ===
        "function"
      ) {

        decoratePalaceMeta();

      }


      if (
        typeof renderSafeDaiVan ===
        "function"
      ) {

        renderSafeDaiVan();

      }

    }


    return {

      lunar,
      solar,
      canChi,
      hourBranch,
      gender,
      time,
      chartLunarMonth,
      npaLeapShift,
      earlyTy:
        Boolean(
          extra.earlyTy
        )

    };

  }


  function clockHour(
    timeValue
  ) {

    let hour;


    if (
      timeValue &&
      typeof timeValue ===
      "object"
    ) {

      hour =
        Number(
          timeValue.hour ??
          timeValue.hours ??
          timeValue.h
        );

    }

    else if (
      typeof timeValue ===
      "number"
    ) {

      hour =
        timeValue;

    }

    else {

      hour =
        Number(
          String(
            timeValue ||
            "00:00"
          )
            .split(":")[0]
        );

    }


    if (
      !Number.isFinite(
        hour
      )
    ) {

      return 0;

    }


    return mod(
      Math.floor(
        hour
      ),
      24
    );

  }


  function nextSolarDate(
    day,
    month,
    year
  ) {

    const date =
      new Date(
        year,
        month - 1,
        day
      );


    date.setDate(
      date.getDate() + 1
    );


    return {

      day:
        date.getDate(),

      month:
        date.getMonth() + 1,

      year:
        date.getFullYear()

    };

  }


  /*
     23:00–23:59 là giờ Tý của ngày âm hôm sau.
  */

  function chartCalendar(
    solar,
    lunar,
    time
  ) {

    if (
      clockHour(
        time
      ) < 23
    ) {

      return {
        solar,
        lunar,
        earlyTy: false
      };

    }


    const next =
      nextSolarDate(
        solar.day,
        solar.month,
        solar.year
      );


    return {

      solar: next,

      lunar:
        solarToLunar(
          next.day,
          next.month,
          next.year
        ),

      earlyTy: true

    };

  }


  /* =====================================================
     16. CSS
  ===================================================== */

  function installStyle() {

    if (
      document.getElementById(
        "birth-form-style"
      )
    ) {

      return;

    }


    const style =
      document.createElement(
        "style"
      );


    style.id =
      "birth-form-style";


    style.textContent = `

      .birth-main-form:not(.birth-thanh-chi) {
        width: min(520px, 94%);

        margin: 4px auto 8px;
        padding: 8px 10px;

        border: 1px solid #c8b993;
        border-radius: 5px;

        background:
          rgba(255,255,255,.32);

        color: #111;
      }

      .birth-thanh-chi {
        color: #1f1a14;
      }

      .birth-form-title {
        margin: 0 0 6px;

        text-align: center;

        font-size: 14px;
        font-weight: 700;
      }

      .birth-mode-row {
        display: flex;

        align-items: center;
        justify-content: center;

        flex-wrap: wrap;

        gap: 12px;

        margin-bottom: 6px;

        font-size: 12px;
      }

      .birth-mode-row label,
      .birth-gender-box label {
        display: inline-flex;

        align-items: center;

        gap: 4px;

        cursor: pointer;
      }

      .birth-date-row {
        display: grid;

        grid-template-columns:
          1fr 1fr 1.35fr;

        gap: 7px;

        margin-bottom: 8px;
      }

      .birth-extra-row {
        display: grid;

        grid-template-columns:
          1fr 1fr;

        gap: 8px;

        margin-bottom: 8px;
      }

      .birth-form-field {
        display: flex;

        flex-direction: column;

        gap: 3px;
      }

      .birth-form-field > label {
        font-size: 11px;
        font-weight: 700;
      }

      .birth-form-field input,
      .birth-form-field select {
        width: 100%;
        min-width: 0;

        padding: 5px 6px;

        border: 1px solid #999;
        border-radius: 4px;

        background: #fff;

        font: inherit;
        font-size: 13px;

        text-align: center;
      }

      .birth-time-24-box {
        display: flex;

        align-items: center;
        justify-content: center;

        gap: 5px;
      }

      .birth-time-24-box select {
        width: 72px;

        cursor: pointer;

        text-align-last: center;
      }

      .birth-time-24-colon {
        font-size: 16px;
        font-weight: 700;
      }

      .birth-time-24-note {
        margin-top: 3px;

        text-align: center;

        font-size: 10px;

        color: #666;
      }

      .birth-gender-box {
        min-height: 29px;

        display: flex;

        align-items: center;
        justify-content: center;

        gap: 15px;

        border: 1px solid #999;
        border-radius: 4px;

        background: #fff;

        font-size: 12px;
      }

      .birth-leap-row {
        display: none;

        align-items: center;
        justify-content: center;

        margin: 2px 0 8px;

        font-size: 12px;
      }

      .birth-leap-row.is-visible {
        display: flex;
      }

      .birth-submit {
        display: block;

        width: 150px;

        margin: 8px auto 0;
        padding: 7px 12px;

        border: 1px solid #7a1f12;
        border-radius: 8px;

        background:
          linear-gradient(
            180deg,
            #b53722,
            #7a1f12
          );

        color: #fff8ef;

        font: inherit;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.06em;

        cursor: pointer;
      }

      .birth-submit:hover {
        filter: brightness(1.05);
      }

      .birth-result {
        margin-top: 9px;
        padding-top: 8px;

        border-top: 1px solid #d1c7ad;

        font-size: 12px;
        line-height: 1.5;

        text-align: center;
      }

      .birth-error {
        color: #c00000;
        font-weight: 700;
      }

      .birth-engine-hidden {
        display: none !important;
      }

      @media (max-width: 700px) {

        .birth-main-form {
          width: 98%;
          padding: 9px;
        }

        .birth-date-row {
          grid-template-columns:
            1fr 1fr;
        }

        .birth-year-field {
          grid-column:
            1 / -1;
        }

        .birth-extra-row {
          grid-template-columns:
            1fr;
        }

      }

    `;


    document.head.appendChild(
      style
    );

  }


  /* =====================================================
     17. ẨN CONTROL ENGINE CŨ
  ===================================================== */

  function hideEngineControls() {

    [
      "yearStem",
      "yearBranch",
      "menhBranch",
      "lunarMonth",
      "lunarDay",
      "birthHour",
      "gender"
    ]
      .forEach(
        id => {

          const element =
            document.getElementById(
              id
            );


          element
            ?.closest(
              ".demo-control, .test-field"
            )
            ?.classList.add(
              "birth-engine-hidden"
            );

        }
      );

  }


  /* =====================================================
     18. TẠO FORM
  ===================================================== */

  function createBirthForm() {

    if (
      document.getElementById(
        "birthMainForm"
      )
    ) {

      return;

    }


    const mount =
      document.getElementById(
        "birthFormMount"
      )
      ||
      document.querySelector(
        ".input-panel"
      )
      ||
      document.querySelector(
        ".center-content"
      );


    if (!mount) {
      return;
    }


    const box =
      document.createElement(
        "div"
      );


    box.id =
      "birthMainForm";


    box.className =
      "birth-main-form birth-thanh-chi";


    box.innerHTML = `

      <div class="thanh-chi-roll thanh-chi-roll--left" aria-hidden="true"></div>

      <div class="thanh-chi-sheet">
        <div class="thanh-chi-meander thanh-chi-meander--top" aria-hidden="true"></div>

        <div class="thanh-chi-banner">
          <span class="thanh-chi-cloud" aria-hidden="true"></span>
          <h2 class="birth-form-title">Lập lá số Tử Vi</h2>
          <span class="thanh-chi-cloud" aria-hidden="true"></span>
        </div>

        <div class="thanh-chi-body">
          <div class="thanh-chi-yin-yang" aria-hidden="true"></div>

          <div class="birth-mode-row">
            <label>
              <input
                type="radio"
                name="birthCalendarMode"
                value="solar"
                checked
              >
              Dương lịch
            </label>
            <label>
              <input
                type="radio"
                name="birthCalendarMode"
                value="lunar"
              >
              Âm lịch
            </label>
          </div>

          <div class="birth-date-row">
            <div class="birth-form-field">
              <label for="birthInputDay">Ngày</label>
              <input
                id="birthInputDay"
                type="number"
                min="1"
                max="31"
                value="7"
              >
            </div>
            <div class="birth-form-field">
              <label for="birthInputMonth">Tháng</label>
              <input
                id="birthInputMonth"
                type="number"
                min="1"
                max="12"
                value="2"
              >
            </div>
            <div class="birth-form-field birth-year-field">
              <label for="birthInputYear">Năm</label>
              <input
                id="birthInputYear"
                type="number"
                min="1800"
                max="2200"
                value="2002"
              >
            </div>
          </div>

          <div class="birth-extra-row">
            <div class="birth-form-field">
              <label>Giờ sinh</label>
              <input
                id="birthInputTime"
                type="time"
                value="12:00"
                hidden
              >
              <div class="birth-time-24-box">
                <select
                  id="birthInputHour24"
                  aria-label="Giờ sinh"
                >
                  ${buildNumberOptions(0, 23, 12)}
                </select>
                <span class="birth-time-24-colon">:</span>
                <select
                  id="birthInputMinute24"
                  aria-label="Phút sinh"
                >
                  ${buildNumberOptions(0, 59, 0)}
                </select>
              </div>
              <div class="birth-time-24-note">
                Giờ 24h • 00:00–23:59
              </div>
            </div>

            <div class="birth-form-field">
              <label>Giới tính</label>
              <div class="birth-gender-box">
                <label>
                  <input
                    type="radio"
                    name="birthGender"
                    value="Nam"
                    checked
                  >
                  Nam
                </label>
                <label>
                  <input
                    type="radio"
                    name="birthGender"
                    value="Nữ"
                  >
                  Nữ
                </label>
              </div>
            </div>
          </div>

          <label
            id="birthLeapRow"
            class="birth-leap-row"
          >
            <input
              id="birthLeapMonth"
              type="checkbox"
            >
            Tháng nhuận
          </label>

          <button
            id="buildBirthChart"
            class="birth-submit"
            type="button"
          >
            LẬP LÁ SỐ
          </button>

          <div
            id="birthFormResult"
            class="birth-result"
          ></div>
        </div>

        <div class="thanh-chi-meander thanh-chi-meander--bottom" aria-hidden="true"></div>
      </div>

      <div class="thanh-chi-roll thanh-chi-roll--right" aria-hidden="true"></div>
    `;


    mount.appendChild(
      box
    );


    syncLegacyTimeInput();

  }


  /* =====================================================
     19. MODE DƯƠNG / ÂM
  ===================================================== */

  function updateCalendarModeUI() {

    const mode =
      document.querySelector(
        'input[name="birthCalendarMode"]:checked'
      )?.value;


    const leapRow =
      document.getElementById(
        "birthLeapRow"
      );


    const leapInput =
      document.getElementById(
        "birthLeapMonth"
      );


    if (!leapRow) {
      return;
    }


    const isLunar =
      mode === "lunar";


    leapRow.classList.toggle(
      "is-visible",
      isLunar
    );


    if (
      !isLunar &&
      leapInput
    ) {

      leapInput.checked =
        false;

    }

  }


  /* =====================================================
     20. KẾT QUẢ
  ===================================================== */

  function renderBirthSummary(
    state
  ) {

    const result =
      document.getElementById(
        "birthFormResult"
      );


    if (!result) {
      return;
    }


    const leapText =
      state.lunar.leap
        ? " nhuận"
        : "";


    result.innerHTML = `
      <b>
        ${state.canChi.stem}
        ${state.canChi.branch}
      </b>

      &nbsp;•&nbsp;

      Giờ
      <b>${state.hourBranch}</b>

      <br>

      Dương:
      ${pad2(state.solar.day)}/${
        pad2(state.solar.month)
      }/${state.solar.year}

      &nbsp; | &nbsp;

      Âm:
      ${state.lunar.day}/${
        state.lunar.month
      }${leapText}/${
        state.lunar.year
      }
      ${
        state.earlyTy
          ? "<br>23:00–23:59 tính sang ngày âm sau."
          : ""
      }
    `;

  }


  function renderBirthError(
    message
  ) {

    const result =
      document.getElementById(
        "birthFormResult"
      );


    if (!result) {
      return;
    }


    result.innerHTML = `
      <span class="birth-error">
        ${message}
      </span>
    `;

  }


  /* =====================================================
     21. ĐỌC FORM
  ===================================================== */

  function readForm() {

    syncLegacyTimeInput();


    return {

      mode:
        document.querySelector(
          'input[name="birthCalendarMode"]:checked'
        )?.value
        || "solar",


      day:
        Number(
          document.getElementById(
            "birthInputDay"
          )?.value
        ),


      month:
        Number(
          document.getElementById(
            "birthInputMonth"
          )?.value
        ),


      year:
        Number(
          document.getElementById(
            "birthInputYear"
          )?.value
        ),


      time:
        getBirthTime24(),


      gender:
        document.querySelector(
          'input[name="birthGender"]:checked'
        )?.value
        || "Nam",


      leap:
        Boolean(
          document.getElementById(
            "birthLeapMonth"
          )?.checked
        )

    };

  }


  /* =====================================================
     22. ĐIỀU HƯỚNG TRANG CHỦ / LÁ SỐ
  ===================================================== */

  const VIEW_STORAGE_KEY =
    "tuvi:view";


  const BIRTH_STORAGE_KEY =
    "tuvi:birth";


  function isChartViewActive() {

    return (
      document.body.classList.contains(
        "is-chart"
      )
    );

  }


  function saveBirthForm(
    data = readForm()
  ) {

    try {

      localStorage.setItem(
        BIRTH_STORAGE_KEY,
        JSON.stringify(
          data
        )
      );

    } catch (_) {}

  }


  function loadBirthForm() {

    try {

      const raw =
        localStorage.getItem(
          BIRTH_STORAGE_KEY
        );


      if (!raw) {
        return null;
      }


      return JSON.parse(
        raw
      );

    } catch (_) {

      return null;

    }

  }


  function applyBirthFormData(
    data
  ) {

    if (!data) {
      return false;
    }


    const modeInput =
      document.querySelector(
        `input[name="birthCalendarMode"][value="${
          data.mode === "lunar"
            ? "lunar"
            : "solar"
        }"]`
      );


    if (modeInput) {
      modeInput.checked =
        true;
    }


    const dayEl =
      document.getElementById(
        "birthInputDay"
      );


    const monthEl =
      document.getElementById(
        "birthInputMonth"
      );


    const yearEl =
      document.getElementById(
        "birthInputYear"
      );


    if (
      dayEl &&
      Number.isFinite(
        data.day
      )
    ) {
      dayEl.value =
        data.day;
    }


    if (
      monthEl &&
      Number.isFinite(
        data.month
      )
    ) {
      monthEl.value =
        data.month;
    }


    if (
      yearEl &&
      Number.isFinite(
        data.year
      )
    ) {
      yearEl.value =
        data.year;
    }


    if (
      typeof data.time ===
      "string" &&
      /^\d{2}:\d{2}$/.test(
        data.time
      )
    ) {

      const [
        hh,
        mm
      ] =
        data.time.split(
          ":"
        );


      const hourEl =
        document.getElementById(
          "birthInputHour24"
        );


      const minuteEl =
        document.getElementById(
          "birthInputMinute24"
        );


      if (hourEl) {
        hourEl.value =
          String(
            Number(
              hh
            )
          );
      }


      if (minuteEl) {
        minuteEl.value =
          String(
            Number(
              mm
            )
          );
      }


      syncLegacyTimeInput();

    }


    const genderInput =
      document.querySelector(
        `input[name="birthGender"][value="${
          data.gender === "Nữ"
            ? "Nữ"
            : "Nam"
        }"]`
      );


    if (genderInput) {
      genderInput.checked =
        true;
    }


    const leapEl =
      document.getElementById(
        "birthLeapMonth"
      );


    if (leapEl) {
      leapEl.checked =
        Boolean(
          data.leap
        );
    }


    updateCalendarModeUI();


    syncGenderToEngine(
      data.gender === "Nữ"
        ? "Nữ"
        : "Nam"
    );


    return true;

  }


  function saveViewYearMonth() {

    try {

      const year =
        document.getElementById(
          "viewYear"
        )?.value;


      const month =
        document.getElementById(
          "viewMonth"
        )?.value;


      localStorage.setItem(
        "tuvi:view-year",
        year
        || ""
      );


      localStorage.setItem(
        "tuvi:view-month",
        month
        || ""
      );

    } catch (_) {}

  }


  function restoreViewYearMonth() {

    try {

      const year =
        localStorage.getItem(
          "tuvi:view-year"
        );


      const month =
        localStorage.getItem(
          "tuvi:view-month"
        );


      const yearEl =
        document.getElementById(
          "viewYear"
        );


      const monthEl =
        document.getElementById(
          "viewMonth"
        );


      if (
        yearEl &&
        year
      ) {
        yearEl.value =
          year;
      }


      if (
        monthEl &&
        month
      ) {
        monthEl.value =
          month;
      }

    } catch (_) {}

  }


  function updateChartBirthSummary(
    state
  ) {

    const body =
      document.getElementById(
        "chartBirthBody"
      );


    if (
      !body ||
      !state
    ) {
      return;
    }


    const solarText =
      state.solar
        ? `${pad2(state.solar.day)}/${pad2(state.solar.month)}/${state.solar.year}`
        : "—";


    const leapText =
      state.lunar?.leap
        ? " nhuận"
        : "";


    const lunarText =
      state.lunar
        ? `${state.lunar.day}/${state.lunar.month}${leapText}/${state.lunar.year}`
        : "—";


    const canChiText =
      state.canChi
        ? `${state.canChi.stem} ${state.canChi.branch}`
        : "";


    const hourText =
      state.hourBranch
      || state.time
      || "—";


    body.innerHTML = `
      <div><strong>${state.gender || ""}</strong>${canChiText ? ` • ${canChiText}` : ""}</div>
      <div>Dương: ${solarText}</div>
      <div>Âm: ${lunarText}</div>
      <div>Giờ: ${hourText}</div>
      ${
        state.earlyTy
          ? "<div>23:00–23:59 tính sang ngày âm sau.</div>"
          : ""
      }
    `;

  }


  function rememberView(name) {

    try {

      localStorage.setItem(
        VIEW_STORAGE_KEY,
        name
      );


      sessionStorage.setItem(
        VIEW_STORAGE_KEY,
        name
      );

    } catch (_) {}

  }


  function prefersReducedMotion() {
    try {
      return window
        .matchMedia(
          "(prefers-reduced-motion: reduce)"
        )
        .matches;
    } catch (_) {
      return false;
    }
  }


  function afterScenePaint(fn) {
    requestAnimationFrame(() => {
      requestAnimationFrame(fn);
    });
  }


  function runSceneTransition(update) {
    if (
      !prefersReducedMotion() &&
      typeof document.startViewTransition ===
        "function"
    ) {
      try {
        const tx =
          document.startViewTransition(
            () => {
              update();
            }
          );

        return tx.finished.catch(
          () => {}
        );
      } catch (_) {
        /* fall through */
      }
    }

    const root =
      document.documentElement;

    root.classList.add(
      "is-scene-swap"
    );
    update();

    return new Promise(resolve => {
      window.setTimeout(
        () => {
          root.classList.remove(
            "is-scene-swap"
          );
          resolve();
        },
        prefersReducedMotion()
          ? 0
          : 360
      );
    });
  }


  function applyFrontView() {
    const gate =
      document.getElementById(
        "gateView"
      );
    const chart =
      document.getElementById(
        "chartView"
      );
    const home =
      document.getElementById(
        "homeView"
      );

    try {
      window.DichQuai?.hide?.();
    } catch (_) {}
    try {
      window.CoHocTools?.hideBatTu?.();
    } catch (_) {}

    gate?.classList.remove("is-hidden");
    chart?.classList.add("is-hidden");
    home?.classList.add("is-hidden");

    document.body.classList.remove(
      "is-chart",
      "has-luan-scroll",
      "is-dich-quai",
      "is-bat-tu"
    );
    document.body.classList.add(
      "is-home"
    );

    rememberView("gate");
    window.scrollTo(0, 0);
  }


  function applyChartView() {
    const gate =
      document.getElementById(
        "gateView"
      );
    const chart =
      document.getElementById(
        "chartView"
      );
    const home =
      document.getElementById(
        "homeView"
      );

    gate?.classList.add("is-hidden");
    home?.classList.add("is-hidden");
    chart?.classList.remove("is-hidden");

    document.body.classList.remove(
      "is-home"
    );
    document.body.classList.add(
      "is-chart"
    );

    rememberView("chart");
  }


  function notifyChartShown() {
    window.dispatchEvent(
      new Event("resize")
    );
    document.dispatchEvent(
      new CustomEvent(
        "tuvi:chart-shown"
      )
    );
  }


  function showFrontView() {
    if (
      document.body.classList.contains(
        "is-home"
      ) &&
      !document
        .getElementById("gateView")
        ?.classList.contains(
          "is-hidden"
        )
    ) {
      applyFrontView();
      return Promise.resolve();
    }

    return runSceneTransition(
      applyFrontView
    );
  }


  function showGateView() {
    return showFrontView();
  }


  function showHomeView() {
    return showFrontView();
  }


  let curtainHandoff = false;
  let openingChart = false;


  function sceneCurtain() {
    let el =
      document.getElementById(
        "sceneCurtain"
      );

    if (el) {
      return el;
    }

    el =
      document.createElement(
        "div"
      );

    el.id = "sceneCurtain";
    el.className = "scene-curtain";
    el.setAttribute(
      "aria-hidden",
      "true"
    );
    el.innerHTML =
      '<div class="scene-curtain-card">' +
      '<img src="assets/ngoc-ty.png" alt="" width="72" height="72">' +
      "<p>Đang lập lá số</p>" +
      "</div>";

    document.body.appendChild(el);
    return el;
  }


  function showChartView() {
    if (
      document.body.classList.contains(
        "is-chart"
      ) &&
      !document
        .getElementById("chartView")
        ?.classList.contains(
          "is-hidden"
        )
    ) {
      afterScenePaint(notifyChartShown);
      return Promise.resolve();
    }

    if (curtainHandoff) {
      curtainHandoff = false;
      applyChartView();
      const chart =
        document.getElementById(
          "chartView"
        );
      chart?.classList.add(
        "is-arriving"
      );
      afterScenePaint(
        notifyChartShown
      );
      window.setTimeout(
        () => {
          chart?.classList.remove(
            "is-arriving"
          );
        },
        680
      );
      return Promise.resolve();
    }

    return runSceneTransition(
      applyChartView
    ).then(() => {
      afterScenePaint(notifyChartShown);
    });
  }


  function openChartFromGate() {
    if (openingChart) {
      return Promise.resolve(false);
    }

    if (
      prefersReducedMotion()
    ) {
      return buildChartFromBirthForm(
        {
          openChart: true
        }
      );
    }

    if (
      !buildChartFromBirthForm(
        {
          openChart: false,
          validateOnly: true
        }
      )
    ) {
      return false;
    }

    const curtain =
      sceneCurtain();
    const gate =
      document.getElementById(
        "gateView"
      );
    const button =
      document.getElementById(
        "buildBirthChart"
      );

    curtain.classList.remove(
      "is-off"
    );
    curtain.classList.add(
      "is-on"
    );
    gate?.classList.add(
      "is-leaving"
    );
    if (button) {
      button.disabled = true;
    }
    openingChart = true;

    return new Promise(
      resolve => {
        window.setTimeout(
          () => {
            const ok =
              buildChartFromBirthForm(
                {
                  openChart: false
                }
              );

            if (!ok) {
              gate?.classList.remove(
                "is-leaving"
              );
              curtain.classList.remove(
                "is-on"
              );
              if (button) {
                button.disabled = false;
              }
              openingChart = false;
              resolve(false);
              return;
            }

            curtainHandoff = true;

            showChartView()
              .then(() => {
                gate?.classList.remove(
                  "is-leaving"
                );
                curtain.classList.remove(
                  "is-on"
                );
                curtain.classList.add(
                  "is-off"
                );
                window.setTimeout(
                  () => {
                    curtain.classList.remove(
                      "is-off"
                    );
                    if (button) {
                      button.disabled = false;
                    }
                    openingChart = false;
                    resolve(true);
                  },
                  640
                );
              });
          },
          180
        );
      }
    );
  }


  /* =====================================================
     23. LẬP LÁ SỐ
  ===================================================== */

  function buildChartFromBirthForm(
    options = {}
  ) {

    const openChart =
      options.openChart === true;
    const validateOnly =
      options.validateOnly === true;


    const {
      mode,
      day,
      month,
      year,
      time,
      gender,
      leap
    } =
      readForm();


    if (
      !Number.isInteger(day) ||
      !Number.isInteger(month) ||
      !Number.isInteger(year)
    ) {

      renderBirthError(
        "Ngày tháng năm không hợp lệ."
      );

      return false;

    }


    if (
      month < 1 ||
      month > 12
    ) {

      renderBirthError(
        "Tháng phải từ 1 đến 12."
      );

      return false;

    }


    if (
      day < 1 ||
      day > 31
    ) {

      renderBirthError(
        "Ngày không hợp lệ."
      );

      return false;

    }


    let lunar;
    let solar;


    /* -------------------------------------------------
       NHẬP DƯƠNG LỊCH
    ------------------------------------------------- */

    if (
      mode === "solar"
    ) {

      if (
        !isValidSolarDate(
          day,
          month,
          year
        )
      ) {

        renderBirthError(
          "Ngày Dương lịch không tồn tại."
        );

        return false;

      }


      solar = {
        day,
        month,
        year
      };


      lunar =
        solarToLunar(
          day,
          month,
          year
        );

    }


    /* -------------------------------------------------
       NHẬP ÂM LỊCH
    ------------------------------------------------- */

    else {

      if (
        day > 30
      ) {

        renderBirthError(
          "Ngày Âm lịch chỉ từ 1 đến 30."
        );

        return false;

      }


      solar =
        lunarToSolar(
          day,
          month,
          year,
          leap
        );


      if (!solar) {

        renderBirthError(
          "Tháng nhuận này không tồn tại trong năm đã nhập."
        );

        return false;

      }


      /*
         Kiểm tra ngược để bắt tháng 29 ngày.
      */

      const verify =
        solarToLunar(
          solar.day,
          solar.month,
          solar.year
        );


      if (
        verify.day !== day ||
        verify.month !== month ||
        verify.year !== year ||
        Boolean(
          verify.leap
        ) !== leap
      ) {

        renderBirthError(
          "Ngày Âm lịch không tồn tại."
        );

        return false;

      }


      lunar = {
        day,
        month,
        year,
        leap
      };

    }


    if (validateOnly) {
      return true;
    }


    const charted =
      chartCalendar(
        solar,
        lunar,
        time
      );


    solar =
      charted.solar;


    lunar =
      charted.lunar;


    const state =
      applyBirthData(
        lunar,
        solar,
        time,
        gender,
        {
          earlyTy:
            charted.earlyTy
        }
      );


    window.birthChartState =
      state;


    renderBirthSummary(
      state
    );


    updateChartBirthSummary(
      state
    );


    /*
       Báo các engine phía sau.
    */

    document.dispatchEvent(
      new CustomEvent(
        "tuvi:birth-updated",
        {
          detail:
            state
        }
      )
    );


    saveBirthForm({
      mode,
      day,
      month,
      year,
      time,
      gender,
      leap
    });


    saveViewYearMonth();


    if (
      openChart ||
      isChartViewActive()
    ) {

      showChartView();

    }


    return true;

  }


  /* =====================================================
     24. AUTO BUILD
  ===================================================== */

  let autoBuildTimer =
    null;


  function scheduleAutoBuild(
    delay = 220
  ) {

    /*
       Chỉ rebuild khi đang xem lá số.
       Trang chủ chỉ lập khi bấm nút.
    */

    if (
      !isChartViewActive()
    ) {
      return;
    }


    clearTimeout(
      autoBuildTimer
    );


    autoBuildTimer =
      setTimeout(
        () => {

          autoBuildTimer =
            null;

          buildChartFromBirthForm();

        },
        delay
      );

  }


  function flushAutoBuild(
    openChart = true,
    animate = false
  ) {

    clearTimeout(
      autoBuildTimer
    );


    autoBuildTimer =
      null;


    if (
      animate &&
      openChart &&
      !isChartViewActive()
    ) {
      return openChartFromGate();
    }

    return buildChartFromBirthForm(
      {
        openChart
      }
    );

  }


  /* =====================================================
     25. EVENTS
  ===================================================== */

  function bindEvents() {

    document
      .querySelectorAll(
        'input[name="birthCalendarMode"]'
      )
      .forEach(
        input => {

          input.addEventListener(
            "change",
            () => {

              updateCalendarModeUI();

              scheduleAutoBuild(
                80
              );

            }
          );

        }
      );


    document
      .querySelectorAll(
        'input[name="birthGender"]'
      )
      .forEach(
        input => {

          input.addEventListener(
            "change",
            () => {

              syncGenderToEngine(
                input.value
              );

              scheduleAutoBuild(
                80
              );

            }
          );

        }
      );


    [
      "birthInputDay",
      "birthInputMonth",
      "birthInputYear",
      "birthInputHour24",
      "birthInputMinute24"
    ]
      .forEach(
        id => {

          const element =
            document.getElementById(
              id
            );


          if (!element) {
            return;
          }


          element.addEventListener(
            "input",
            () => {

              if (
                id ===
                "birthInputHour24" ||
                id ===
                "birthInputMinute24"
              ) {

                syncLegacyTimeInput();

              }


              scheduleAutoBuild();

            }
          );


          element.addEventListener(
            "change",
            () => {

              if (
                id ===
                "birthInputHour24" ||
                id ===
                "birthInputMinute24"
              ) {

                syncLegacyTimeInput();

              }


              scheduleAutoBuild(
                80
              );

            }
          );

        }
      );


    document
      .getElementById(
        "birthLeapMonth"
      )
      ?.addEventListener(
        "change",
        () =>
          scheduleAutoBuild(
            80
          )
      );


    document
      .getElementById(
        "buildBirthChart"
      )
      ?.addEventListener(
        "click",
        () =>
          flushAutoBuild(
            true,
            true
          )
      );


    document
      .getElementById(
        "editBirthInfo"
      )
      ?.addEventListener(
        "click",
        () => {
          if (
            window.CoHocTools?.isBatTuActive?.()
          ) {
            window.CoHocTools.editBatTu?.();
            return;
          }
          if (
            window.CoHocTools?.isDichQuaiActive?.() ||
            window.DichQuai?.isActive?.()
          ) {
            window.CoHocTools.editKinhDich?.();
            return;
          }
          showHomeView();
        }
      );


    document
      .getElementById("openBirthForm")
      ?.addEventListener(
        "click",
        () =>
          showHomeView()
      );


    document
      .getElementById("backToGate")
      ?.addEventListener(
        "click",
        () =>
          showGateView()
      );


    document
      .getElementById("chartBrandHomeBtn")
      ?.addEventListener(
        "click",
        () =>
          showGateView()
      );


    const toolBar =
      document.getElementById(
        "appToolBar"
      );


    if (
      toolBar &&
      toolBar.dataset.bound !== "1"
    ) {

      toolBar.dataset.bound = "1";

      toolBar.addEventListener(
        "click",
        event => {
          const btn =
            event.target.closest(
              "[data-tool]"
            );

          if (!btn) {
            return;
          }

          const tool =
            btn.dataset.tool;

          if (tool === "xin-xam") {
            if (
              typeof window.XinXam
                ?.open ===
              "function"
            ) {
              window.XinXam.open();
            }
            return;
          }

          if (tool === "van-nien") {
            if (
              typeof window.VanNien
                ?.openModal ===
              "function"
            ) {
              window.VanNien.openModal();
            } else {
              showGateView();
            }
            return;
          }

          if (
            (tool === "kinh-dich" ||
              tool === "phong-thuy" ||
              tool === "bat-tu" ||
              tool === "thu-vien") &&
            typeof window.CoHocTools
              ?.open === "function" &&
            window.CoHocTools.open(tool)
          ) {
            return;
          }
        }
      );

    }


    document.addEventListener(
      "change",
      event => {

        const id =
          event.target?.id;


        if (
          id === "viewYear" ||
          id === "viewMonth"
        ) {

          saveViewYearMonth();

        }

      }
    );


    document
      .getElementById(
        "birthMainForm"
      )
      ?.addEventListener(
        "keydown",
        event => {

          if (
            event.key !==
            "Enter"
          ) {

            return;

          }


          if (
            event.target?.type ===
            "radio"
          ) {

            return;

          }


          event.preventDefault();

          flushAutoBuild(
            true,
            true
          );

        }
      );

  }


  const ONBOARD_KEY =
    "tuvi-onboard-v1";


  function dismissOnboard() {
    try {
      localStorage.setItem(
        ONBOARD_KEY,
        "1"
      );
    } catch (_) {}

    document
      .getElementById("appOnboard")
      ?.setAttribute("hidden", "");
  }


  function setupOnboard() {
    const el =
      document.getElementById(
        "appOnboard"
      );

    if (!el) {
      return;
    }

    let seen = false;

    try {
      seen =
        localStorage.getItem(
          ONBOARD_KEY
        ) === "1";
    } catch (_) {}

    if (seen) {
      el.setAttribute("hidden", "");
      return;
    }

    el.removeAttribute("hidden");

    el
      .querySelector(
        "[data-onboard-skip]"
      )
      ?.addEventListener(
        "click",
        dismissOnboard
      );

    el
      .querySelector(
        "[data-onboard-go]"
      )
      ?.addEventListener(
        "click",
        () => {
          dismissOnboard();
          document
            .getElementById(
              "birthInputDay"
            )
            ?.focus();
        }
      );
  }


  /* =====================================================
     26. INIT
  ===================================================== */

  const PANEL_DETAILS_KEY = "tuvi-panel-details-open";

  function setupPanelDetailsAccordion() {
    const toggle = document.getElementById("panelDetailsToggle");
    const details = document.getElementById("panelDetails");
    if (!toggle || !details) return;

    const label = toggle.querySelector(".panel-details-toggle-label");

    function applyOpen(open) {
      document.body.classList.toggle("panel-details-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (label) {
        label.textContent = open
          ? "Thu gọn chi tiết"
          : "Chi tiết · hạn · liên hệ";
      }
      toggle
        .querySelector(".panel-details-toggle-chevron")
        ?.classList.toggle("is-open", open);
      try {
        localStorage.setItem(PANEL_DETAILS_KEY, open ? "1" : "0");
      } catch (_) {}
    }

    let saved = false;
    try {
      saved = localStorage.getItem(PANEL_DETAILS_KEY) === "1";
    } catch (_) {}

    applyOpen(saved);

    toggle.addEventListener("click", () => {
      applyOpen(!document.body.classList.contains("panel-details-open"));
    });
  }

  function init() {

    installStyle();

    createBirthForm();

    hideEngineControls();

    setupPanelDetailsAccordion();

    /*
       Khôi phục form đã lưu trước khi bind/build.
    */

    applyBirthFormData(
      loadBirthForm()
    );

    updateCalendarModeUI();

    bindEvents();

    setupOnboard();

    syncGenderToEngine(
      document.querySelector(
        'input[name="birthGender"]:checked'
      )?.value
      || "Nam"
    );


    let savedView =
      "home";


    try {

      savedView =
        sessionStorage.getItem(
          VIEW_STORAGE_KEY
        )
        || localStorage.getItem(
          VIEW_STORAGE_KEY
        )
        || "home";

    } catch (_) {}


    if (
      savedView === "chart"
    ) {

      /*
         Defer nhẹ để stars / lưu niên /
         van-footer kịp bind event trước.
      */

      setTimeout(
        () => {

          restoreViewYearMonth();


          const ok =
            flushAutoBuild(
              true
            );


          if (!ok) {
            showHomeView();
            return;
          }


          /*
             viewYear/viewMonth mount sau engine —
             restore lại rồi kích hoạt đổi năm/tháng.
          */

          setTimeout(
            () => {

              restoreViewYearMonth();


              document
                .getElementById(
                  "viewYear"
                )
                ?.dispatchEvent(
                  new Event(
                    "change",
                    {
                      bubbles: true
                    }
                  )
                );


              document
                .getElementById(
                  "viewMonth"
                )
                ?.dispatchEvent(
                  new Event(
                    "change",
                    {
                      bubbles: true
                    }
                  )
                );


              saveViewYearMonth();


              document.dispatchEvent(
                new CustomEvent(
                  "tuvi:chart-shown"
                )
              );

            },
            80
          );

        },
        30
      );

    }

    else if (
      savedView === "form"
    ) {

      showHomeView();

    }

    else {

      showGateView();

    }

  }


  if (
    document.readyState ===
    "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      init,
      {
        once: true
      }
    );

  }

  else {

    init();

  }


  /* =====================================================
     27. API
  ===================================================== */

  function restoreFromSavedPayload(payload, openChart = true) {
    if (!payload || typeof payload !== "object") {
      return false;
    }

    const ok = applyBirthFormData({
      mode: payload.mode === "lunar" ? "lunar" : "solar",
      day: Number(payload.day),
      month: Number(payload.month),
      year: Number(payload.year),
      time: String(payload.time || "07:00"),
      gender: payload.gender === "Nữ" ? "Nữ" : "Nam",
      leap: !!payload.leap
    });

    if (!ok && ok !== undefined) {
      /* applyBirthFormData returns false only when !data */
    }

    updateCalendarModeUI();

    return buildChartFromBirthForm({
      openChart: !!openChart
    });
  }

  window.BirthFormEngine = {

    solarToLunar,

    lunarToSolar,

    getYearCanChi,

    timeToBranch,

    chartCalendar,

    build:
      () =>
        flushAutoBuild(
          true
        ),

    scheduleBuild:
      scheduleAutoBuild,

    showHome:
      showHomeView,

    showGate:
      showGateView,

    showChart:
      showChartView,

    refreshBirthSummary: () => {
      updateChartBirthSummary(
        window.birthChartState || null
      );
    },

    getState:
      () =>
        window.birthChartState
        || null,

    restoreFromSaved:
      restoreFromSavedPayload,

    readFormForSave:
      () => {
        try {
          return readForm();
        } catch {
          return null;
        }
      }

  };

})();