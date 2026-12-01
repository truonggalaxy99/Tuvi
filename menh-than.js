/* =========================================================
   MENH-THAN.JS
   AN MỆNH - AN THÂN

   Quy tắc:
   - Tháng 1 khởi tại Dần, đếm thuận.
   - Từ vị trí tháng sinh:
       MỆNH = đếm nghịch giờ sinh
       THÂN = đếm thuận giờ sinh

   Giờ Tý = 0
   Giờ Sửu = 1
   ...
========================================================= */


/* =========================================================
   1. DỮ LIỆU
========================================================= */

const BIRTH_HOURS = [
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


/* =========================================================
   2. TẠO SELECT TEST NẾU CHƯA CÓ
========================================================= */

function createTestSelectField({
  id,
  label,
  values,
  defaultValue
}) {

  const field =
    document.createElement("div");


  field.className =
    "test-field";


  const options =
    values
      .map(
        value => `
          <option
            value="${value}"
            ${
              String(value) ===
              String(defaultValue)
                ? "selected"
                : ""
            }
          >
            ${value}
          </option>
        `
      )
      .join("");


  field.innerHTML = `
    <label for="${id}">
      ${label}
    </label>

    <select id="${id}">
      ${options}
    </select>
  `;


  return field;
}


/* =========================================================
   3. ĐẢM BẢO INPUT THÁNG ÂM / GIỜ SINH
========================================================= */

function createMenhThanInputs() {

  const container =
    document.querySelector(
      ".birth-test"
    );


  if (!container) {
    return;
  }


  const menhSelect =
    document.getElementById(
      "menhBranch"
    );


  const menhField =
    menhSelect?.closest(
      ".test-field"
    );


  /*
     Mệnh được tính tự động.
  */

  if (menhField) {

    menhField.style.display =
      "none";

  }


  /*
     Tháng âm.
  */

  if (
    !document.getElementById(
      "lunarMonth"
    )
  ) {

    const monthField =
      createTestSelectField({
        id: "lunarMonth",
        label: "Tháng âm",
        values:
          Array.from(
            { length: 12 },
            (_, index) =>
              index + 1
          ),
        defaultValue: 2
      });


    if (menhField) {

      container.insertBefore(
        monthField,
        menhField
      );

    }

    else {

      container.appendChild(
        monthField
      );

    }

  }


  /*
     Giờ sinh.
  */

  if (
    !document.getElementById(
      "birthHour"
    )
  ) {

    const hourField =
      createTestSelectField({
        id: "birthHour",
        label: "Giờ sinh",
        values: BIRTH_HOURS,
        defaultValue: "Ngọ"
      });


    if (menhField) {

      container.insertBefore(
        hourField,
        menhField
      );

    }

    else {

      container.appendChild(
        hourField
      );

    }

  }

}


/* =========================================================
   4. VỊ TRÍ THÁNG ÂM

   Tháng 1  = Dần
   Tháng 2  = Mão
   ...
   Tháng 12 = Sửu
========================================================= */

function getLunarMonthBranch(
  lunarMonth
) {

  const danIndex =
    ZODIAC.indexOf(
      "Dần"
    );


  return ZODIAC[
    mod(
      danIndex +
      Number(lunarMonth) -
      1,
      12
    )
  ];

}


/* =========================================================
   5. AN MỆNH
========================================================= */

function calculateMenhBranch(
  lunarMonth,
  birthHour
) {

  const monthBranch =
    getLunarMonthBranch(
      lunarMonth
    );


  const monthIndex =
    ZODIAC.indexOf(
      monthBranch
    );


  const hourIndex =
    BIRTH_HOURS.indexOf(
      birthHour
    );


  if (
    monthIndex < 0 ||
    hourIndex < 0
  ) {

    return "";
  }


  return ZODIAC[
    mod(
      monthIndex -
      hourIndex,
      12
    )
  ];

}


/* =========================================================
   6. AN THÂN
========================================================= */

function calculateThanBranch(
  lunarMonth,
  birthHour
) {

  const monthBranch =
    getLunarMonthBranch(
      lunarMonth
    );


  const monthIndex =
    ZODIAC.indexOf(
      monthBranch
    );


  const hourIndex =
    BIRTH_HOURS.indexOf(
      birthHour
    );


  if (
    monthIndex < 0 ||
    hourIndex < 0
  ) {

    return "";
  }


  return ZODIAC[
    mod(
      monthIndex +
      hourIndex,
      12
    )
  ];

}


/* =========================================================
   7. ĐỌC MỆNH / THÂN TỪ INPUT HIỆN TẠI
========================================================= */

function getCurrentMenhThan() {

  const lunarMonth =
    Number(
      document.getElementById(
        "lunarMonth"
      )?.value
    );


  const birthHour =
    document.getElementById(
      "birthHour"
    )?.value;


  if (
    !Number.isFinite(
      lunarMonth
    ) ||
    !birthHour
  ) {

    return null;
  }


  const menhBranch =
    calculateMenhBranch(
      lunarMonth,
      birthHour
    );


  const thanBranch =
    calculateThanBranch(
      lunarMonth,
      birthHour
    );


  if (
    !menhBranch ||
    !thanBranch
  ) {

    return null;
  }


  return {
    lunarMonth,
    birthHour,
    menhBranch,
    thanBranch
  };

}


/* =========================================================
   8. HIỂN THỊ CHỮ THÂN
========================================================= */

function renderThanMarker(
  thanBranch
) {

  /*
     Chỉ có một marker.
  */

  document
    .querySelectorAll(
      ".than-marker"
    )
    .forEach(
      marker =>
        marker.remove()
    );


  const palaceName =
    document.querySelector(
      `.palace[data-branch="${thanBranch}"] .palace-name`
    );


  if (!palaceName) {
    return;
  }


  const marker =
    document.createElement(
      "span"
    );


  marker.className =
    "than-marker";


  marker.textContent =
    "THÂN";


  palaceName.appendChild(
    marker
  );

}


/* =========================================================
   9. THÔNG TIN THÂN Ở TRUNG TÂM
========================================================= */

function renderThanInfo(
  thanBranch
) {

  let info =
    document.getElementById(
      "thanInfo"
    );


  if (!info) {

    info =
      document.createElement(
        "div"
      );


    info.id =
      "thanInfo";


    info.className =
      "than-info";


    const tuViInfo =
      document.querySelector(
        ".tuvi-info"
      );


    if (tuViInfo) {

      tuViInfo.insertAdjacentElement(
        "afterend",
        info
      );

    }

    else {

      document
        .querySelector(
          ".center-content"
        )
        ?.appendChild(
          info
        );

    }

  }


  const thanPalace =
    palaceByBranch[
      thanBranch
    ] || "";


  info.innerHTML = `
    <div class="than-info-row">
      <span>Thân an tại</span>
      <strong>${thanBranch}</strong>
    </div>

    <div class="than-info-row">
      <span>Thân cư</span>
      <strong>${thanPalace}</strong>
    </div>
  `;

}


/* =========================================================
   10. CHỈ VẼ LẠI THÂN

   Dùng khi script.js vừa render lại cung,
   nhưng vị trí Mệnh / Thân không thay đổi.
========================================================= */

function refreshThanDisplay() {

  const state =
    getCurrentMenhThan();


  if (!state) {
    return;
  }


  renderThanMarker(
    state.thanBranch
  );


  renderThanInfo(
    state.thanBranch
  );

}


/* =========================================================
   11. TÍNH LẠI MỆNH + THÂN

   Chỉ cần gọi khi:
   - tháng âm thay đổi
   - giờ sinh thay đổi
========================================================= */

function calculateMenhThan() {

  const state =
    getCurrentMenhThan();


  const menhSelect =
    document.getElementById(
      "menhBranch"
    );


  if (
    !state ||
    !menhSelect
  ) {

    return;
  }


  /*
     Đồng bộ Mệnh cho engine chính.
  */

  menhSelect.value =
    state.menhBranch;


  /*
     Dựng lại:
     - 12 cung
     - Cục
     - 14 Chính Tinh
     - tuổi Đại Vận
  */

  calculateChart();


  /*
     Can Chi / Ngũ Hành cung.
  */

  if (
    typeof decoratePalaceMeta ===
    "function"
  ) {

    decoratePalaceMeta();

  }


  /*
     calculateChart() vừa dựng lại DOM,
     nên gắn THÂN sau cùng.
  */

  renderThanMarker(
    state.thanBranch
  );


  renderThanInfo(
    state.thanBranch
  );

}


/* =========================================================
   12. EVENTS
========================================================= */

function bindMenhThanEvents() {

  /*
     Tháng / giờ làm thay đổi Mệnh và Thân.
  */

  [
    "lunarMonth",
    "birthHour"
  ]
    .forEach(
      id => {

        document
          .getElementById(id)
          ?.addEventListener(
            "change",
            calculateMenhThan
          );

      }
    );


  /*
     Can năm / ngày âm:
     script.js đã calculateChart() trước.

     Ta KHÔNG tính toàn bộ lá số lần thứ hai.
     Chỉ gắn lại THÂN vì renderPalaces()
     đã xóa marker cũ.
  */

  [
    "yearStem",
    "lunarDay"
  ]
    .forEach(
      id => {

        document
          .getElementById(id)
          ?.addEventListener(
            "change",
            refreshThanDisplay
          );

      }
    );


  /*
     birth-form.js có thể lập lại toàn bộ
     dữ liệu sinh bằng code.
  */

  document.addEventListener(
    "tuvi:birth-updated",
    refreshThanDisplay
  );

}


/* =========================================================
   13. KHỞI ĐỘNG
========================================================= */

function initMenhThan() {

  createMenhThanInputs();

  bindMenhThanEvents();

  calculateMenhThan();

}


initMenhThan();


/* =========================================================
   14. API
========================================================= */

window.refreshThanDisplay =
  refreshThanDisplay;