/* =========================================================
   DAI-VAN.JS
   ĐẠI VẬN 10 NĂM

   Phần tính và render tuổi Đại Vận chính
   đã được gom vào script.js:

      renderSafeDaiVan()

   File này chỉ:
   - tạo input giới tính nếu chưa có
   - giữ API tương thích cho các file cũ
========================================================= */


/* =========================================================
   1. ÂM DƯƠNG THIÊN CAN
========================================================= */

const STEM_YIN_YANG = {
  Giáp: "Dương",
  Ất: "Âm",

  Bính: "Dương",
  Đinh: "Âm",

  Mậu: "Dương",
  Kỷ: "Âm",

  Canh: "Dương",
  Tân: "Âm",

  Nhâm: "Dương",
  Quý: "Âm"
};


/* =========================================================
   2. TẠO INPUT GIỚI TÍNH
========================================================= */

function createGenderInput() {

  /*
     Nếu birth-form.js hoặc file khác
     đã tạo rồi thì dùng luôn.
  */

  if (
    document.getElementById(
      "gender"
    )
  ) {

    return;
  }


  const container =
    document.querySelector(
      ".birth-test"
    )
    ||
    document.querySelector(
      ".center-content"
    );


  if (!container) {
    return;
  }


  const field =
    document.createElement(
      "div"
    );


  field.className =
    "test-field";


  field.innerHTML = `
    <label for="gender">
      Giới tính
    </label>

    <select id="gender">
      <option value="Nam" selected>
        Nam
      </option>

      <option value="Nữ">
        Nữ
      </option>
    </select>
  `;


  container.prepend(
    field
  );

}


/* =========================================================
   3. CHIỀU ĐẠI VẬN

   Dương Nam / Âm Nữ → thuận
   Âm Nam / Dương Nữ → nghịch
========================================================= */

function getDaiVanDirection(
  yearStem,
  gender
) {

  const yinYang =
    STEM_YIN_YANG[
      yearStem
    ];


  return (
    (
      yinYang === "Dương" &&
      gender === "Nam"
    )
    ||
    (
      yinYang === "Âm" &&
      gender === "Nữ"
    )
  )
    ? 1
    : -1;
}


/* =========================================================
   4. LẤY SỐ CỤC HIỆN TẠI

   Không đọc chữ "Nhị / Tam / Tứ..."
   trên giao diện nữa.

   Dùng trực tiếp engine getCuc() của script.js.
========================================================= */

function getCurrentCucNumber() {

  const yearStem =
    document.getElementById(
      "yearStem"
    )?.value;


  const menhBranch =
    document.getElementById(
      "menhBranch"
    )?.value;


  if (
    !yearStem ||
    !menhBranch ||
    typeof getCuc !== "function"
  ) {

    return null;
  }


  return (
    getCuc(
      yearStem,
      menhBranch
    )?.number
    ||
    null
  );
}


/* =========================================================
   5. RENDER ĐẠI VẬN

   Logic thật nằm trong script.js.
   Giữ tên hàm cũ để tương thích.
========================================================= */

function renderDaiVan() {

  if (
    typeof renderSafeDaiVan ===
    "function"
  ) {

    renderSafeDaiVan();

  }

}


/* =========================================================
   6. REFRESH ĐẠI VẬN

   API cũ vẫn giữ.
========================================================= */

function refreshDaiVan() {

  renderDaiVan();

}


/* =========================================================
   7. KHỞI ĐỘNG
========================================================= */

createGenderInput();

renderDaiVan();


/* =========================================================
   8. API TƯƠNG THÍCH
========================================================= */

window.renderDaiVan =
  renderDaiVan;


window.refreshDaiVan =
  refreshDaiVan;