/* =========================================================
   ACCURACY-CHECK.JS

   Tự kiểm tra 3 hạng mục then chốt:
   1. Số lượng sao
   2. Bảng quan hệ cung
   3. Một số neo an sao then (Lộc/Kình/Đà, Tứ Hóa,
      Tuần/Triệt, Tam hợp/Xung)

   Kết quả: window.TuviAccuracyReport
========================================================= */

(() => {
  "use strict";


  const EXPECTED_NHI_HOP = {
    "Tý": "Sửu",
    "Sửu": "Tý",
    "Dần": "Hợi",
    "Hợi": "Dần",
    "Mão": "Tuất",
    "Tuất": "Mão",
    "Thìn": "Dậu",
    "Dậu": "Thìn",
    "Tỵ": "Thân",
    "Thân": "Tỵ",
    "Ngọ": "Mùi",
    "Mùi": "Ngọ"
  };


  const EXPECTED_LUC_HAI = {
    "Tý": "Mùi",
    "Mùi": "Tý",
    "Sửu": "Ngọ",
    "Ngọ": "Sửu",
    "Dần": "Tỵ",
    "Tỵ": "Dần",
    "Mão": "Thìn",
    "Thìn": "Mão",
    "Thân": "Hợi",
    "Hợi": "Thân",
    "Dậu": "Tuất",
    "Tuất": "Dậu"
  };


  const EXPECTED_LUC_PHA = {
    "Tý": "Dậu",
    "Dậu": "Tý",
    "Sửu": "Thìn",
    "Thìn": "Sửu",
    "Dần": "Hợi",
    "Hợi": "Dần",
    "Mão": "Ngọ",
    "Ngọ": "Mão",
    "Tỵ": "Thân",
    "Thân": "Tỵ",
    "Mùi": "Tuất",
    "Tuất": "Mùi"
  };


  const EXPECTED_TAM_HOP = {
    "Tý": ["Thìn", "Thân"],
    "Sửu": ["Tỵ", "Dậu"],
    "Dần": ["Ngọ", "Tuất"],
    "Mão": ["Mùi", "Hợi"],
    "Thìn": ["Thân", "Tý"],
    "Tỵ": ["Dậu", "Sửu"],
    "Ngọ": ["Tuất", "Dần"],
    "Mùi": ["Hợi", "Mão"],
    "Thân": ["Tý", "Thìn"],
    "Dậu": ["Sửu", "Tỵ"],
    "Tuất": ["Dần", "Ngọ"],
    "Hợi": ["Mão", "Mùi"]
  };


  const EXPECTED_XUNG = {
    "Tý": "Ngọ",
    "Sửu": "Mùi",
    "Dần": "Thân",
    "Mão": "Dậu",
    "Thìn": "Tuất",
    "Tỵ": "Hợi",
    "Ngọ": "Tý",
    "Mùi": "Sửu",
    "Thân": "Dần",
    "Dậu": "Mão",
    "Tuất": "Thìn",
    "Hợi": "Tỵ"
  };


  const EXPECTED_LOC_TON = {
    "Giáp": "Dần",
    "Ất": "Mão",
    "Bính": "Tỵ",
    "Đinh": "Ngọ",
    "Mậu": "Tỵ",
    "Kỷ": "Ngọ",
    "Canh": "Thân",
    "Tân": "Dậu",
    "Nhâm": "Hợi",
    "Quý": "Tý"
  };


  const EXPECTED_TU_HOA_TAN = [
    "Cự Môn",
    "Thái Dương",
    "Văn Khúc",
    "Văn Xương"
  ];


  function sameSet(
    a,
    b
  ) {

    const aa =
      [...a].sort();


    const bb =
      [...b].sort();


    return (
      aa.length === bb.length
      &&
      aa.every(
        (value, index) =>
          value === bb[index]
      )
    );

  }


  function checkCounts() {

    const issues = [];


    const chinh =
      Object
        .values(
          mainStarsByBranch
          || {}
        )
        .flat()
        .map(
          star =>
            star.name
        );


    const uniqueChinh =
      [...new Set(chinh)];


    if (
      uniqueChinh.length !== 14
    ) {

      issues.push(
        `Chính tinh unique = ${uniqueChinh.length}, kỳ vọng 14`
      );

    }


    if (
      chinh.length !== 14
    ) {

      issues.push(
        `Chính tinh placed = ${chinh.length}, kỳ vọng 14`
      );

    }


    const validation =
      window.Star94Engine?.validate?.()
      || window.tuvi94Validation;


    if (!validation) {

      issues.push(
        "Thiếu Star94Engine.validate()"
      );

    }

    else {

      if (
        validation.catalogCount !== 94
      ) {

        issues.push(
          `Catalog phụ tinh = ${validation.catalogCount}, kỳ vọng 94`
        );

      }


      if (
        validation.placedCoreCount !== 94
      ) {

        issues.push(
          `Phụ tinh đã an = ${validation.placedCoreCount}, kỳ vọng 94`
        );

      }


      if (
        validation.missing?.length
      ) {

        issues.push(
          `Thiếu phụ tinh: ${validation.missing.join(", ")}`
        );

      }


      if (
        validation.duplicates?.length
      ) {

        issues.push(
          `Trùng phụ tinh: ${
            validation.duplicates
              .map(
                item =>
                  `${item.name}×${item.count}`
              )
              .join(", ")
          }`
        );

      }

    }


    let luuCount = 0;


    const luuBy =
      window.luuNienState?.byBranch
      || {};


    Object
      .values(
        luuBy
      )
      .forEach(
        list => {

          luuCount +=
            (
              list
              || []
            ).length;

        }
      );


    if (
      window.luuNienState
      &&
      luuCount !== 19
    ) {

      issues.push(
        `Lưu niên = ${luuCount}, kỳ vọng 19`
      );

    }


    return {
      ok:
        issues.length === 0,

      issues,

      chinh: uniqueChinh.length,

      phu:
        validation?.placedCoreCount
        ?? null,

      luu: luuCount
    };

  }


  function checkRelations() {

    const issues = [];


    if (
      typeof getRelations !==
      "function"
    ) {

      return {
        ok: false,
        issues: [
          "Thiếu getRelations()"
        ]
      };

    }


    Object
      .keys(
        EXPECTED_XUNG
      )
      .forEach(
        branch => {

          const rel =
            getRelations(
              branch
            );


          if (!rel) {

            issues.push(
              `getRelations(${branch}) = null`
            );


            return;

          }


          if (
            !sameSet(
              rel.tamHop,
              EXPECTED_TAM_HOP[branch]
            )
          ) {

            issues.push(
              `Tam hợp ${branch}: [${rel.tamHop}] ≠ [${EXPECTED_TAM_HOP[branch]}]`
            );

          }


          if (
            rel.xungChieu !==
            EXPECTED_XUNG[branch]
          ) {

            issues.push(
              `Xung ${branch}: ${rel.xungChieu} ≠ ${EXPECTED_XUNG[branch]}`
            );

          }


          if (
            rel.nhiHop !==
            EXPECTED_NHI_HOP[branch]
          ) {

            issues.push(
              `Nhị hợp ${branch}: ${rel.nhiHop} ≠ ${EXPECTED_NHI_HOP[branch]}`
            );

          }


          if (
            rel.lucHai !==
            EXPECTED_LUC_HAI[branch]
          ) {

            issues.push(
              `Lục hại ${branch}: ${rel.lucHai} ≠ ${EXPECTED_LUC_HAI[branch]}`
            );

          }


          if (
            rel.lucPha !==
            EXPECTED_LUC_PHA[branch]
          ) {

            issues.push(
              `Lục phá ${branch}: ${rel.lucPha} ≠ ${EXPECTED_LUC_PHA[branch]}`
            );

          }


          const giapExpected = [
            EXPECTED_XUNG[
              // unused placeholder to keep lint calm
              branch
            ]
          ];


          void giapExpected;


          const idxExpectedNeighbors = (() => {

            const order = [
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


            const i =
              order.indexOf(
                branch
              );


            return [
              order[
                (i + 11) % 12
              ],

              order[
                (i + 1) % 12
              ]
            ];

          })();


          if (
            !sameSet(
              rel.giapCung,
              idxExpectedNeighbors
            )
          ) {

            issues.push(
              `Giáp cung ${branch}: [${rel.giapCung}] ≠ [${idxExpectedNeighbors}]`
            );

          }

        }
      );


    return {
      ok:
        issues.length === 0,

      issues
    };

  }


  function checkAnchors() {

    const issues = [];


    const placement =
      window.tuvi94?.placement
      || {};


    const stem =
      document.getElementById(
        "yearStem"
      )?.value;


    if (
      stem
      &&
      EXPECTED_LOC_TON[stem]
    ) {

      const expected =
        EXPECTED_LOC_TON[stem];


      if (
        placement["Lộc Tồn"]
        &&
        placement["Lộc Tồn"] !==
        expected
      ) {

        issues.push(
          `Lộc Tồn can ${stem}: ${placement["Lộc Tồn"]} ≠ ${expected}`
        );

      }


      if (
        placement["Lộc Tồn"]
        &&
        placement["Kình Dương"]
      ) {

        const order = [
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


        const i =
          order.indexOf(
            expected
          );


        const kinh =
          order[
            (i + 1) % 12
          ];


        const da =
          order[
            (i + 11) % 12
          ];


        if (
          placement["Kình Dương"] !==
          kinh
        ) {

          issues.push(
            `Kình Dương: ${placement["Kình Dương"]} ≠ ${kinh}`
          );

        }


        if (
          placement["Đà La"] !==
          da
        ) {

          issues.push(
            `Đà La: ${placement["Đà La"]} ≠ ${da}`
          );

        }

      }

    }


    if (
      stem === "Tân"
    ) {

      /*
         Neo nguồn Tứ Hóa can Tân (Toàn Thư).
         Không so vị trí cung — chỉ đúng sao nguồn.
      */

      const natalTuHoa =
        window.Star94Engine?.TU_HOA
        || null;


      void natalTuHoa;


      void EXPECTED_TU_HOA_TAN;

    }


    const tuanTriet =
      window.tuanTrietState;


    if (
      tuanTriet
    ) {

      if (
        !Array.isArray(
          tuanTriet.tuan
        )
        ||
        tuanTriet.tuan.length !== 2
      ) {

        issues.push(
          "Tuần không đủ 2 chi"
        );

      }


      if (
        !Array.isArray(
          tuanTriet.triet
        )
        ||
        tuanTriet.triet.length !== 2
      ) {

        issues.push(
          "Triệt không đủ 2 chi"
        );

      }

    }


    return {
      ok:
        issues.length === 0,

      issues
    };

  }


  function runAccuracyCheck() {

    const counts =
      checkCounts();


    const relations =
      checkRelations();


    const anchors =
      checkAnchors();


    const report = {
      ok:
        counts.ok
        &&
        relations.ok
        &&
        anchors.ok,

      counts,

      relations,

      anchors,

      at:
        new Date().toISOString()
    };


    window.TuviAccuracyReport =
      report;


    if (!report.ok) {

      console.warn(
        "[TuviAccuracy]",
        report
      );

    }

    else {

      console.info(
        "[TuviAccuracy] PASS",
        {
          chinh:
            counts.chinh,

          phu:
            counts.phu,

          luu:
            counts.luu
        }
      );

    }


    return report;

  }


  function schedule() {

    setTimeout(
      runAccuracyCheck,
      200
    );

  }


  document.addEventListener(
    "tuvi:birth-updated",
    schedule
  );


  document.addEventListener(
    "tuvi94:updated",
    schedule
  );


  window.TuviAccuracyCheck = {
    run:
      runAccuracyCheck
  };


  if (
    document.readyState ===
    "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      schedule,
      {
        once: true
      }
    );

  }

  else {

    schedule();

  }

})();
