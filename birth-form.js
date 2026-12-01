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
    gender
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
      lunar.month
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
      time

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

      .birth-main-form {
        width: min(520px, 94%);

        margin: 4px auto 8px;
        padding: 8px 10px;

        border: 1px solid #c8b993;
        border-radius: 5px;

        background:
          rgba(255,255,255,.32);

        color: #111;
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

        border: 1px solid #755f35;
        border-radius: 4px;

        background: #f3e4bb;

        font: inherit;
        font-size: 13px;
        font-weight: 700;

        cursor: pointer;
      }

      .birth-submit:hover {
        background: #ead59b;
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


    const center =
      document.querySelector(
        ".center-content"
      );


    if (!center) {
      return;
    }


    const box =
      document.createElement(
        "div"
      );


    box.id =
      "birthMainForm";


    box.className =
      "birth-main-form";


    box.innerHTML = `

      <div class="birth-form-title">
        THÔNG TIN SINH
      </div>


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

          <label for="birthInputDay">
            Ngày
          </label>

          <input
            id="birthInputDay"
            type="number"
            min="1"
            max="31"
            value="7"
          >

        </div>


        <div class="birth-form-field">

          <label for="birthInputMonth">
            Tháng
          </label>

          <input
            id="birthInputMonth"
            type="number"
            min="1"
            max="12"
            value="2"
          >

        </div>


        <div class="
          birth-form-field
          birth-year-field
        ">

          <label for="birthInputYear">
            Năm
          </label>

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

          <label>
            Giờ sinh
          </label>

          <!--
            Giữ input cũ để tương thích API.
          -->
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
              ${buildNumberOptions(
                0,
                23,
                12
              )}
            </select>

            <span class="birth-time-24-colon">
              :
            </span>

            <select
              id="birthInputMinute24"
              aria-label="Phút sinh"
            >
              ${buildNumberOptions(
                0,
                59,
                0
              )}
            </select>

          </div>

          <div class="birth-time-24-note">
            Giờ 24h • 00:00–23:59
          </div>

        </div>


        <div class="birth-form-field">

          <label>
            Giới tính
          </label>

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
    `;


    /*
       QUAN TRỌNG:

       Đặt ngay dưới tiêu đề.

       Không dùng center.insertBefore(viewYearBox)
       vì Năm xem có thể nằm trong một wrapper khác,
       khiến browser báo NotFoundError.
    */

    const title =
      center.querySelector(
        "h1"
      );


    if (title) {

      title.insertAdjacentElement(
        "afterend",
        box
      );

    }

    else {

      center.prepend(
        box
      );

    }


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
     22. LẬP LÁ SỐ
  ===================================================== */

  function buildChartFromBirthForm() {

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

      return;

    }


    if (
      month < 1 ||
      month > 12
    ) {

      renderBirthError(
        "Tháng phải từ 1 đến 12."
      );

      return;

    }


    if (
      day < 1 ||
      day > 31
    ) {

      renderBirthError(
        "Ngày không hợp lệ."
      );

      return;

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

        return;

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

        return;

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

        return;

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

        return;

      }


      lunar = {
        day,
        month,
        year,
        leap
      };

    }


    const state =
      applyBirthData(
        lunar,
        solar,
        time,
        gender
      );


    window.birthChartState =
      state;


    renderBirthSummary(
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

  }


  /* =====================================================
     23. AUTO BUILD
  ===================================================== */

  let autoBuildTimer =
    null;


  function scheduleAutoBuild(
    delay = 220
  ) {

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


  function flushAutoBuild() {

    clearTimeout(
      autoBuildTimer
    );


    autoBuildTimer =
      null;


    buildChartFromBirthForm();

  }


  /* =====================================================
     24. EVENTS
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
        flushAutoBuild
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

          flushAutoBuild();

        }
      );

  }


  /* =====================================================
     25. INIT
  ===================================================== */

  function init() {

    installStyle();

    createBirthForm();

    hideEngineControls();

    updateCalendarModeUI();

    bindEvents();

    syncGenderToEngine(
      document.querySelector(
        'input[name="birthGender"]:checked'
      )?.value
      || "Nam"
    );


    /*
       Defer nhẹ để stars / lưu niên /
       van-footer kịp bind event trước khi
       lập lá số lần đầu theo form.
    */

    setTimeout(
      buildChartFromBirthForm,
      30
    );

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
     26. API
  ===================================================== */

  window.BirthFormEngine = {

    solarToLunar,

    lunarToSolar,

    getYearCanChi,

    timeToBranch,

    build:
      flushAutoBuild,

    scheduleBuild:
      scheduleAutoBuild,

    getState:
      () =>
        window.birthChartState
        || null

  };

})();