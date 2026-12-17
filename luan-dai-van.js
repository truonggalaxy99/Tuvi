/* =========================================================
   LUAN-DAI-VAN.JS

   Mode Đại vận:
   - Tab riêng cạnh luận 12 cung
   - Highlight cung gốc ĐV (van-footer)
   - Bình giải theo sao nhập hạn VTL
========================================================= */

(() => {
  "use strict";


  const DV_SHORT = {
    "MỆNH": "MỆNH",
    "PHỤ MẪU": "PHỤ",
    "PHÚC ĐỨC": "PHÚC",
    "ĐIỀN TRẠCH": "ĐIỀN",
    "QUAN LỘC": "QUAN",
    "NÔ BỘC": "NÔ",
    "THIÊN DI": "DI",
    "TẬT ÁCH": "TẬT",
    "TÀI BẠCH": "TÀI",
    "TỬ TỨC": "TỬ",
    "PHU THÊ": "PHỐI",
    "HUYNH ĐỆ": "HUYNH"
  };


  const PALACE_RING = [
    "MỆNH",
    "HUYNH ĐỆ",
    "PHU THÊ",
    "TỬ TỨC",
    "TÀI BẠCH",
    "TẬT ÁCH",
    "THIÊN DI",
    "NÔ BỘC",
    "QUAN LỘC",
    "ĐIỀN TRẠCH",
    "PHÚC ĐỨC",
    "PHỤ MẪU"
  ];


  function normalizeStarName(
    name
  ) {

    return String(
      name
      || ""
    )
      .replace(
        /^L\./i,
        ""
      )
      .replace(
        /\s*\(.*\)\s*$/,
        ""
      )
      .replace(
        /\s+/g,
        " "
      )
      .trim()
      .toLocaleUpperCase(
        "vi-VN"
      );

  }


  function isHamStatus(
    status
  ) {

    const s =
      String(
        status
        || ""
      )
        .toLowerCase();


    return (
      s.includes(
        "hãm"
      )
      ||
      s === "h"
      ||
      s.includes(
        "(h)"
      )
    );

  }


  function isMieuVuongStatus(
    status
  ) {

    const s =
      String(
        status
        || ""
      )
        .toLowerCase();


    return (
      s.includes(
        "miếu"
      )
      ||
      s.includes(
        "vượng"
      )
      ||
      s === "m"
      ||
      s === "v"
      ||
      s.includes(
        "(m)"
      )
      ||
      s.includes(
        "(v)"
      )
    );

  }


  function collectBranchStars(
    branch
  ) {

    const chinh =
      (
        mainStarsByBranch?.[branch]
        || []
      )
        .map(
          star => ({
            layer: "chinh",
            name: star.name,
            status: star.status || ""
          })
        );


    const phu =
      (
        window.tuvi94?.byBranch?.[branch]
        || []
      )
        .map(
          star => ({
            layer: "phu",
            name: star.name,
            status: star.status || ""
          })
        );


    return [
      ...chinh,
      ...phu
    ];

  }


  function tptcBranches(
    origin
  ) {

    const Z =
      typeof ZODIAC !== "undefined"
        ? ZODIAC
        : [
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
      Z.indexOf(
        origin
      );


    if (
      i < 0
    ) {

      return [
        origin
      ];

    }


    return [
      origin,
      Z[(i + 4) % 12],
      Z[(i + 6) % 12],
      Z[(i + 8) % 12]
    ];

  }


  function hasAnyStar(
    stars,
    names
  ) {

    const set =
      new Set(
        stars.map(
          s =>
            normalizeStarName(
              s.name
            )
        )
      );


    return (
      names
      || []
    ).some(
      n =>
        set.has(
          normalizeStarName(
            n
          )
        )
    );

  }


  function getState() {

    return (
      window.VanFooterEngine?.getState?.()
      ||
      window.vanFooterState
      ||
      null
    );

  }


  function getPalaceName(
    branch
  ) {

    return (
      palaceByBranch?.[branch]
      ||
      branch
      || ""
    );

  }


  function matchRules(
    rules,
    state,
    focusBranch
  ) {

    const origin =
      focusBranch
      ||
      state?.daiVanOrigin;


    if (
      !origin
    ) {

      return [];

    }


    const banStars =
      collectBranchStars(
        origin
      );


    const tptc =
      tptcBranches(
        origin
      );


    const tptcStars =
      tptc
        .filter(
          b =>
            b !== origin
        )
        .flatMap(
          collectBranchStars
        );


    const allStars =
      [
        ...banStars,
        ...tptcStars
      ];


    const gender =
      document.querySelector(
        "input[name='birthGender']:checked"
      )?.value
      ||
      document.getElementById(
        "gender"
      )?.value
      ||
      window.birthChartState?.gender
      || "Nam";


    const matched = [];


    rules.forEach(
      rule => {

        const when =
          rule.when
          || {};


        if (
          when.gender
          &&
          when.gender !== gender
        ) {

          return;

        }


        if (
          when.branchesAny
          &&
          !when.branchesAny.includes(
            origin
          )
        ) {

          return;

        }


        if (
          when.anyStars
          &&
          !hasAnyStar(
            banStars,
            when.anyStars
          )
        ) {

          return;

        }


        if (
          when.requireAllStars
        ) {

          const okAll =
            (
              when.requireAllStars
              || []
            ).every(
              name =>
                hasAnyStar(
                  banStars,
                  [
                    name
                  ]
                )
            );


          if (!okAll) {
            return;
          }

        }


        if (
          when.anyStarsTptc
          &&
          !hasAnyStar(
            tptcStars,
            when.anyStarsTptc
          )
        ) {

          return;

        }


        if (
          when.anyStarsBanOrTptc
          &&
          !hasAnyStar(
            allStars,
            when.anyStarsBanOrTptc
          )
        ) {

          return;

        }


        if (
          when.requireAllStarsBanOrTptc
        ) {

          const okAll =
            (
              when.requireAllStarsBanOrTptc
              || []
            ).every(
              name =>
                hasAnyStar(
                  allStars,
                  [
                    name
                  ]
                )
            );


          if (!okAll) {
            return;
          }

        }


        if (
          rule.requireHam
          ||
          when.requireHam
        ) {

          const ham =
            banStars.some(
              s =>
                s.layer === "chinh"
                &&
                isHamStatus(
                  s.status
                )
            )
            ||
            banStars.some(
              s =>
                (
                  when.requireAllStars
                  ||
                  when.anyStars
                )
                &&
                hasAnyStar(
                  [s],
                  when.requireAllStars
                  ||
                  when.anyStars
                )
                &&
                isHamStatus(
                  s.status
                )
            );


          if (!ham) {
            return;
          }

        }


        if (
          when.requireMieuVuong
        ) {

          const ok =
            banStars.some(
              s =>
                (
                  !(
                    when.requireAllStars
                    ||
                    when.anyStars
                  )
                  ||
                  hasAnyStar(
                    [s],
                    when.requireAllStars
                    ||
                    when.anyStars
                  )
                )
                &&
                isMieuVuongStatus(
                  s.status
                )
            );


          if (!ok) {
            return;
          }

        }


        const severity =
          rule.severity
          || "info";


        let priority =
          severity === "hung"
            ? 80
            : severity === "info"
              ? 50
              : 10;


        if (
          when.anyStars
          ||
          when.requireAllStars
        ) {

          priority +=
            20;

        }


        if (
          rule.requireHam
          ||
          when.requireMieuVuong
        ) {

          priority +=
            10;

        }


        if (
          when.requireAllStars
          ||
          when.requireAllStarsBanOrTptc
          ||
          (
            when.anyStarsBanOrTptc
            &&
            when.anyStarsBanOrTptc.length > 1
          )
        ) {

          priority +=
            15;

        }


        matched.push({
          id: rule.id,
          pages: rule.pages,
          source: rule.source || "VTL",
          severity,
          text: rule.text,
          when,
          requireHam: !!rule.requireHam,
          priority
        });

      }
    );


    matched.sort(
      (a, b) =>
        b.priority - a.priority
    );


    return matched;

  }


  function matchHanRules(
    state,
    focusBranch
  ) {

    return matchRules(
      [
        ...(
          window.DaiVanVtlHanRules?.RULES
          || []
        ),
        ...(
          window.Npa1953HanRules?.RULES
          || []
        )
      ],
      state,
      focusBranch
    );

  }


  function sourceLabelOf(
    item
  ) {

    const src =
      item.source
      || "VTL";


    if (
      src === "NPA1953"
    ) {

      return `Nguyễn Phúc Ấm · Tử Vi Lập Thành và Phụ Đoán · tr.${item.pages || "?"}`;

    }


    return `Vũ Tài Lục · tr.${item.pages || "?"}`;

  }


  function ruleStarKeys(
    item
  ) {

    return [
      ...(
        item.when?.requireAllStars
        ||
        item.when?.anyStars
        || []
      ),
      ...(
        item.when?.requireAllStarsBanOrTptc
        || []
      )
    ];

  }


  function buildHeading(
    item,
    palaceName,
    branch,
    roleLabel
  ) {

    const stars =
      [
        ...ruleStarKeys(
          item
        ),
        ...(
          item.when?.anyStarsBanOrTptc
          || []
        ).filter(
          name =>
            !ruleStarKeys(
              item
            ).includes(
              name
            )
        )
      ].slice(
        0,
        5
      );


    const role =
      roleLabel
        ? `${roleLabel} `
        : "";


    const place =
      `${role}Đại vận ở cung ${palaceName} (tại ${branch})`;


    if (
      stars.length
    ) {

      let extra =
        "";


      if (
        item.requireHam
        ||
        item.when?.requireHam
      ) {

        extra =
          ", đang yếu";

      }

      else if (
        item.when?.requireMieuVuong
      ) {

        extra =
          ", đang mạnh";

      }


      return `${place} có các sao ${stars.join(", ")}${extra}`;

    }


    if (
      item.severity === "hung"
    ) {

      return `${place} — điểm cần lưu ý`;

    }


    if (
      item.severity === "info"
    ) {

      return `${place} — điểm thuận`;

    }


    return place;

  }


  const DV_FOCUS_ROLES = [
    {
      short: "MỆNH",
      label: "ĐV.Mệnh",
      meaning: "gốc vận 10 năm"
    },
    {
      short: "TÀI",
      label: "ĐV.Tài",
      meaning: "tiền bạc trong vận"
    },
    {
      short: "QUAN",
      label: "ĐV.Quan",
      meaning: "công danh / việc làm trong vận"
    },
    {
      short: "PHỐI",
      label: "ĐV.Phu/Thê",
      meaning: "vợ chồng / tình cảm trong vận"
    },
    {
      short: "TẬT",
      label: "ĐV.Tật",
      meaning: "sức khỏe trong vận"
    },
    {
      short: "DI",
      label: "ĐV.Di",
      meaning: "đi lại / bên ngoài trong vận"
    }
  ];


  function zodiacList() {

    return typeof ZODIAC !== "undefined"
      ? ZODIAC
      : [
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

  }


  function findBranchForDvRole(
    origin,
    roleShort
  ) {

    const engine =
      window.VanFooterEngine;


    if (
      !engine?.getRelativePalaceName
      ||
      !origin
    ) {

      return "";

    }


    for (
      const branch of zodiacList()
    ) {

      if (
        engine.getRelativePalaceName(
          origin,
          branch
        ) === roleShort
      ) {

        return branch;

      }

    }


    return "";

  }


  function refineMatched(
    matched,
    limit = 8
  ) {

    const sorted =
      [
        ...matched
      ].sort(
        (a, b) =>
          b.priority - a.priority
      );


    const hungStars =
      new Set();


    sorted.forEach(
      item => {

        if (
          item.severity !== "hung"
        ) {

          return;

        }


        ruleStarKeys(
          item
        ).forEach(
          name =>
            hungStars.add(
              name
            )
        );

      }
    );


    const out = [];


    sorted.forEach(
      item => {

        if (
          item.severity === "ref"
        ) {

          return;

        }


        const keys =
          ruleStarKeys(
            item
          );


        /*
           Nếu đã có câu hung tổ hợp/đặc thù cho sao X,
           bỏ câu info chỉ nhắc một mình sao X (tránh vừa khen vừa chê loãng).
        */

        if (
          item.severity === "info"
          &&
          keys.length === 1
          &&
          hungStars.has(
            keys[0]
          )
          &&
          !item.when?.requireMieuVuong
          &&
          !(
            item.when?.anyStarsBanOrTptc
            || []
          ).length
          &&
          !(
            item.when?.requireAllStarsBanOrTptc
            || []
          ).length
        ) {

          return;

        }


        if (
          out.some(
            kept =>
              kept.id === item.id
          )
        ) {

          return;

        }


        out.push(
          item
        );

      }
    );


    const capped =
      out.slice(
        0,
        limit
      );


    if (
      !capped.length
    ) {

      return matched
        .filter(
          m =>
            m.severity === "ref"
        )
        .slice(
          0,
          1
        );

    }


    return capped;

  }


  function hotPhuLine(
    branch
  ) {

    return collectBranchStars(
      branch
    )
      .filter(
        s =>
          s.layer === "phu"
      )
      .map(
        s =>
          s.name
      )
      .filter(
        name =>
          /Hóa |Kình|Đà|Hỏa|Linh|Không|Kiếp|Xương|Khúc|Khôi|Việt|Lộc Tồn|Thiên Mã|Tang|Bạch Hổ|Thương|Sứ|Hình|Tả|Hữu|Đường Phù|Thái Tuế|Quan Phù|Đào Hoa|Hồng Loan|Hoa Cái/i.test(
            name
          )
      )
      .slice(
        0,
        10
      )
      .join(", ")
      || "—";

  }


  function chinhLineOf(
    branch
  ) {

    const line =
      collectBranchStars(
        branch
      )
        .filter(
          s =>
            s.layer === "chinh"
        )
        .map(
          s =>
            s.name
        )
        .join(", ");


    return line
      || "không có sao chính";

  }


  function collectDvSections(
    state,
    originBranch
  ) {

    const sections = [];


    const origin =
      originBranch
      ||
      state.daiVanOrigin;


    DV_FOCUS_ROLES.forEach(
      role => {

        const branch =
          findBranchForDvRole(
            origin,
            role.short
          );


        if (
          !branch
        ) {

          return;

        }


        const absPalace =
          getPalaceName(
            branch
          );


        const raw =
          matchHanRules(
            state,
            branch
          );


        const limit =
          role.short === "MỆNH"
            ? 10
            : 4;


        const rules =
          refineMatched(
            raw,
            limit
          );


        if (
          !rules.length
          &&
          role.short !== "MỆNH"
        ) {

          return;

        }


        sections.push({
          role,
          branch,
          absPalace,
          chinhLine:
            chinhLineOf(
              branch
            ),
          phuLine:
            hotPhuLine(
              branch
            ),
          rules
        });

      }
    );


    return sections;

  }


  function buildSummary(
    state,
    sections
  ) {

    const parts = [];


    const root =
      sections.find(
        s =>
          s.role.short === "MỆNH"
      )
      ||
      sections[0];


    const allRules =
      sections.flatMap(
        s =>
          s.rules.filter(
            r =>
              r.severity !== "ref"
          )
      );


    const hung =
      allRules.filter(
        r =>
          r.severity === "hung"
      );


    const info =
      allRules.filter(
        r =>
          r.severity === "info"
      );


    parts.push(
      `Đại vận ${state.daiVanStartAge}–${state.daiVanEndAge} tuổi (năm thứ ${state.yearInDaiVan}/10). Gốc vận ĐV.Mệnh tại ${root?.absPalace || "?"} (${root?.branch || state.daiVanOrigin}), sao chính: ${root?.chinhLine || "—"}.`
    );


    if (
      hung.length
      &&
      info.length
    ) {

      parts.push(
        `Trong vận này vừa có thuận vừa có khó, nhưng cần đặt phần khó lên trước vì sách nói thẳng mức hung khi đã khớp tổ hợp.`
      );

    }

    else if (
      hung.length
    ) {

      parts.push(
        `Nhìn chung chiều khó đang rõ hơn trong mười năm này. Không nên tự làm nhẹ.`
      );

    }

    else if (
      info.length
    ) {

      parts.push(
        `Nhìn chung vận đang có đà thuận. Vẫn nên đối chiếu Mệnh–Thân gốc và các cung ĐV then.`
      );

    }

    else {

      parts.push(
        `Chưa khớp thêm câu nhập hạn then. Tạm nhìn sao tại các cung ĐV và đọc cùng lá gốc.`
      );

    }


    if (
      hung.length
    ) {

      parts.push(
        `Phần khó then: ${
          hung
            .slice(
              0,
              3
            )
            .map(
              r =>
                r.text
            )
            .join(
              " "
            )
        }`
      );

    }


    if (
      info.length
    ) {

      parts.push(
        `Phần thuận then: ${
          info
            .slice(
              0,
              3
            )
            .map(
              r =>
                r.text
            )
            .join(
              " "
            )
        }`
      );

    }


    const sideAlerts =
      sections
        .filter(
          s =>
            s.role.short !== "MỆNH"
            &&
            s.rules.some(
              r =>
                r.severity === "hung"
            )
        )
        .slice(
          0,
          3
        );


    if (
      sideAlerts.length
    ) {

      parts.push(
        `Các cung ĐV then cần lưu ý: ${
          sideAlerts.map(
            s =>
              `${s.role.label} (${s.meaning}) tại ${s.absPalace}`
          ).join(
            "; "
          )
        }.`
      );

    }


    parts.push(
      `Cách dùng: ĐV.Mệnh là gốc sóng 10 năm; ĐV.Tài/Quan/Phu/Tật/Di cho biết tiền, việc, tình cảm, sức khỏe và bên ngoài trong cùng vận. Mệnh–Thân gốc vẫn là nền.`
    );


    return parts;

  }


  function listDaiVanPeriods(
    state
  ) {

    const Z =
      zodiacList();


    const menhIndex =
      Z.indexOf(
        state.menhBranch
      );


    const startAge =
      Number(
        state.cucNumber
      )
      || 6;


    const direction =
      Number(
        state.direction
      )
      || 1;


    if (
      menhIndex < 0
    ) {

      return [];

    }


    const periods = [];


    for (
      let i = 0;
      i < 12;
      i += 1
    ) {

      const ageStart =
        startAge
        +
        i * 10;


      const branch =
        Z[
          (
            menhIndex
            +
            direction * i
            +
            120
          ) % 12
        ];


      periods.push({
        index: i,
        ageStart,
        ageEnd:
          ageStart + 9,
        branch,
        palaceName:
          getPalaceName(
            branch
          ),
        active:
          i === Number(
            state.daiVanPeriod
          )
      });

    }


    return periods;

  }


  let keepScrollY =
    null;


  function readScrollY() {

    return Math.max(
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0
    );

  }


  function writeScrollY(
    y
  ) {

    if (
      !Number.isFinite(
        y
      )
    ) {

      return;

    }


    document.body.scrollTop =
      y;


    document.documentElement.scrollTop =
      y;


    window.scrollTo(
      0,
      y
    );

  }


  function jumpToPeriod(
    ageStart
  ) {

    const state =
      getState();


    const birthYear =
      Number(
        state?.birthYear
        ||
        document.getElementById(
          "birthInputYear"
        )?.value
      );


    const viewInput =
      document.getElementById(
        "viewYear"
      );


    if (
      !Number.isFinite(
        ageStart
      )
      ||
      !Number.isFinite(
        birthYear
      )
      ||
      !viewInput
    ) {

      return;

    }


    keepScrollY =
      readScrollY();


    const targetAge =
      ageStart + 4;


    viewInput.value =
      String(
        birthYear
        +
        targetAge
        -
        1
      );


    viewInput.dispatchEvent(
      new Event(
        "change",
        {
          bubbles: true
        }
      )
    );


    setMode(
      "daivan",
      {
        scrollChart: false
      }
    );


    requestAnimationFrame(
      () =>
        writeScrollY(
          keepScrollY
        )
    );

  }


  function bindPeriodGrid(
    panel
  ) {

    panel
      .querySelectorAll(
        "[data-dv-age-start]"
      )
      .forEach(
        btn => {

          btn.addEventListener(
            "click",
            () => {

              jumpToPeriod(
                Number(
                  btn.dataset.dvAgeStart
                )
              );

            }
          );

        }
      );

  }


  function renderPeriodGrid(
    state
  ) {

    const periods =
      listDaiVanPeriods(
        state
      );


    return `
      <div class="luan-dv-period-grid" role="listbox" aria-label="Chọn đại vận">
        ${
          periods.map(
            p => `
              <button
                type="button"
                class="luan-dv-period${p.active ? " is-active" : ""}"
                data-dv-age-start="${p.ageStart}"
                role="option"
                aria-selected="${p.active ? "true" : "false"}"
              >
                Đại vận ${p.ageStart}-${p.ageEnd} tuổi
              </button>
            `
          ).join("")
        }
      </div>
    `;

  }


  function renderArticles(
    section
  ) {

    if (
      !section.rules.length
    ) {

      return `<p class="luan-empty">Chưa khớp câu nhập hạn then tại ${section.role.label}.</p>`;

    }


    return section.rules.map(
      item => `
        <article class="luan-dv-article">
          <h5 class="luan-dv-article-title">${buildHeading(item, section.absPalace, section.branch, section.role.label)}</h5>
          <p class="luan-dv-article-body">${window.TuviPlain?.forLayer?.(item.text, "dv") || item.text}</p>
          <p class="luan-dv-article-source">${sourceLabelOf(item)}</p>
        </article>
      `
    ).join(
      ""
    );

  }


  function renderPanel() {

    const panel =
      document.getElementById(
        "luanDaiVanPanel"
      );


    if (
      !panel
    ) {

      return;

    }


    const state =
      getState();


    if (
      !state?.daiVanOrigin
    ) {

      panel.innerHTML = `
        <div class="luan-dv-card">
          <div class="luan-dv-banner">Bình giải Đại vận</div>
          <div class="luan-dv-empty">
            Chưa đủ dữ liệu đại vận. Hãy lập lá số và chọn năm xem.
          </div>
        </div>
      `;


      return;

    }


    const sections =
      collectDvSections(
        state
      );


    const root =
      sections.find(
        s =>
          s.role.short === "MỆNH"
      )
      ||
      sections[0];


    const sideSections =
      sections.filter(
        s =>
          s.role.short !== "MỆNH"
          &&
          s.rules.length
      );


    const summary =
      buildSummary(
        state,
        sections
      );


    panel.innerHTML = `
      <div class="luan-dv-card">
        <div class="luan-dv-banner">Bình giải Đại vận</div>
        ${renderPeriodGrid(state)}
        <div class="luan-dv-meta">
          Đang xem: <b>${state.daiVanStartAge}–${state.daiVanEndAge} tuổi</b>
          · <b>${root?.role.label || "ĐV.Mệnh"}</b> tại <b>${root?.absPalace || "?"}</b> (${root?.branch || state.daiVanOrigin})
          · sao chính: <b>${root?.chinhLine || "—"}</b>
          · sao then: <b>${root?.phuLine || "—"}</b>
          · năm xem ${state.viewYear}
        </div>
        <section class="luan-dv-binh">
          <h4 class="luan-dv-section-title">1. Gốc đại vận (${root?.role.label || "ĐV.Mệnh"} — ${root?.role.meaning || "gốc vận"})</h4>
          ${
            root
              ? renderArticles(
                root
              )
              : `<p class="luan-empty">Chưa khớp câu nhập hạn.</p>`
          }

          ${
            sideSections.length
              ? `
                <h4 class="luan-dv-section-title">2. Các cung then trong đại vận</h4>
                ${
                  sideSections.map(
                    section => `
                      <div class="luan-dv-role-block">
                        <h5 class="luan-dv-role-head">${section.role.label} · ${section.role.meaning} · ${section.absPalace} (${section.branch})</h5>
                        <p class="luan-dv-role-meta">Sao chính: <b>${section.chinhLine}</b> · then: <b>${section.phuLine}</b></p>
                        ${renderArticles(section)}
                      </div>
                    `
                  ).join("")
                }
              `
              : ""
          }

          <div class="luan-dv-article luan-dv-article--tomtat">
            <h5 class="luan-dv-article-title">Luận tổng hợp đại vận ${state.daiVanStartAge}–${state.daiVanEndAge} tuổi</h5>
            ${
              summary.map(
                line =>
                  `<p class="luan-dv-article-body">${window.TuviPlain?.speak?.(line) || line}</p>`
              ).join("")
            }
            <p class="luan-dv-article-source">Vũ Tài Lục · chương vận hạn (nói lại cho dễ hiểu, giữ đúng mức sách)</p>
          </div>
        </section>
      </div>
    `;


    bindPeriodGrid(
      panel
    );

  }


  function ensureShell() {

    const mount =
      document.getElementById(
        "luanCungMount"
      );


    if (
      !mount
    ) {

      return null;

    }


    if (
      mount.querySelector(
        ".luan-mode-tabs"
      )
    ) {

      return mount;

    }


    const existing =
      mount.innerHTML;


    mount.innerHTML = `
      <div class="luan-mode-shell">
        <div class="luan-mode-tabs" role="tablist">
          <button type="button" class="luan-mode-tab is-active" data-luan-mode="cung" role="tab" aria-selected="true">12 cung</button>
          <button type="button" class="luan-mode-tab" data-luan-mode="daivan" role="tab" aria-selected="false">Đại vận</button>
        </div>
        <div class="luan-mode-panel is-active" id="luanCungPanel" data-luan-mode-panel="cung"></div>
        <div class="luan-mode-panel" id="luanDaiVanPanel" data-luan-mode-panel="daivan" hidden></div>
      </div>
    `;


    const cungPanel =
      document.getElementById(
        "luanCungPanel"
      );


    if (
      cungPanel
      &&
      existing.trim()
    ) {

      cungPanel.innerHTML =
        existing;

    }


    mount
      .querySelectorAll(
        ".luan-mode-tab"
      )
      .forEach(
        btn => {

          btn.addEventListener(
            "click",
            () =>
              setMode(
                btn.dataset.luanMode
              )
          );

        }
      );


    return mount;

  }


  function setMode(
    mode,
    opts = {}
  ) {

    if (
      window.LuanMode?.setMode
    ) {

      window.LuanMode.setMode(
        mode
      );


      if (
        mode === "daivan"
        &&
        Number.isFinite(
          keepScrollY
        )
      ) {

        writeScrollY(
          keepScrollY
        );

      }


      void opts;


      return;

    }


    if (
      mode === "daivan"
    ) {

      renderPanel();

    }

  }


  function refresh() {

    ensureShell();


    const cungPanel =
      document.getElementById(
        "luanCungPanel"
      );


    const mount =
      document.getElementById(
        "luanCungMount"
      );


    /*
       Nếu luan-cung vừa ghi đè mount (mất tab), dựng lại shell
       và chuyển nội dung cung vào panel.
    */

    if (
      mount
      &&
      !mount.querySelector(
        ".luan-mode-tabs"
      )
    ) {

      ensureShell();

    }


    if (
      document.body.classList.contains(
        "luan-mode-daivan"
      )
      ||
      document.querySelector(
        '.luan-mode-tab[data-luan-mode="daivan"].is-active'
      )
    ) {

      renderPanel();

    }

    else if (
      document.getElementById(
        "luanDaiVanPanel"
      )
    ) {

      renderPanel();

    }


    void cungPanel;

  }


  function bindPalaceAgeJump() {

    if (
      document.body.dataset.dvAgeJump === "1"
    ) {

      return;

    }


    document.body.dataset.dvAgeJump =
      "1";


    document.addEventListener(
      "click",
      event => {

        const ageEl =
          event.target.closest?.(
            ".palace-age"
          );


        if (
          !ageEl
        ) {

          return;

        }


        const startAge =
          parseInt(
            ageEl.textContent,
            10
          );


        const birthYear =
          Number(
            getState()?.birthYear
            ||
            document.getElementById(
              "birthInputYear"
            )?.value
          );


        const viewInput =
          document.getElementById(
            "viewYear"
          );


        if (
          !Number.isFinite(
            startAge
          )
          ||
          !Number.isFinite(
            birthYear
          )
          ||
          !viewInput
        ) {

          return;

        }


        /*
           Tuổi mụ ≈ viewYear - birthYear + 1
           → chọn năm giữa đoạn đại vận để chắc nằm trong 10 năm đó.
        */

        const targetAge =
          startAge + 4;


        const nextYear =
          birthYear
          +
          targetAge
          -
          1;


        viewInput.value =
          String(
            nextYear
          );


        viewInput.dispatchEvent(
          new Event(
            "change",
            {
              bubbles: true
            }
          )
        );


        setMode(
          "daivan"
        );

      }
    );

  }


  function afterCungRender() {

    const mount =
      document.getElementById(
        "luanCungMount"
      );


    if (
      !mount
    ) {

      return;

    }


    /*
       Shell tab đã do luan-cung render sẵn.
       Chỉ bọc lại nếu bản cũ vô tình ghi đè mất tab.
    */

    if (
      !mount.querySelector(
        ".luan-mode-tabs"
      )
    ) {

      const snapshot =
        mount.innerHTML;


      mount.innerHTML = `
        <div class="luan-mode-shell">
          <div class="luan-mode-tabs" role="tablist">
            <button type="button" class="luan-mode-tab is-active" data-luan-mode="cung" role="tab" aria-selected="true">12 cung</button>
            <button type="button" class="luan-mode-tab" data-luan-mode="daivan" role="tab" aria-selected="false">Đại vận</button>
          </div>
          <div class="luan-mode-panel is-active" id="luanCungPanel" data-luan-mode-panel="cung">${snapshot}</div>
          <div class="luan-mode-panel" id="luanDaiVanPanel" data-luan-mode-panel="daivan" hidden></div>
        </div>
      `;


      mount
        .querySelectorAll(
          ".luan-mode-tab"
        )
        .forEach(
          btn => {

            btn.addEventListener(
              "click",
              () =>
                setMode(
                  btn.dataset.luanMode
                )
            );

          }
        );

    }


    renderPanel();


    if (
      document.body.classList.contains(
        "luan-mode-luunguyet"
      )
    ) {

      window.LuanMode?.setMode?.(
        "luunguyet"
      );

    }

    else if (
      document.body.classList.contains(
        "luan-mode-tieuvan"
      )
    ) {

      window.LuanMode?.setMode?.(
        "tieuvan"
      );

    }

    else if (
      document.body.classList.contains(
        "luan-mode-daivan"
      )
    ) {

      setMode(
        "daivan"
      );

    }

  }


  function init() {

    bindPalaceAgeJump();


    document.addEventListener(
      "tuvi:daivan-updated",
      () => {

        renderPanel();


        if (
          Number.isFinite(
            keepScrollY
          )
        ) {

          const y =
            keepScrollY;


          requestAnimationFrame(
            () => {

              writeScrollY(
                y
              );


              keepScrollY =
                null;

            }
          );

        }

      }
    );


    document.addEventListener(
      "tuvi:luan-shell-ready",
      () =>
        afterCungRender()
    );


    document.addEventListener(
      "tuvi:chart-shown",
      () =>
        setTimeout(
          afterCungRender,
          120
        )
    );


    document.addEventListener(
      "tuvi:birth-updated",
      () =>
        setTimeout(
          afterCungRender,
          180
        )
    );


    setTimeout(
      afterCungRender,
      200
    );

  }


  window.LuanDaiVanEngine = {
    refresh: afterCungRender,
    renderPanel,
    setMode,
    matchRules,
    matchHanRules,
    refineMatched,
    collectDvSections,
    buildSummary,
    findBranchForDvRole,
    buildHeading,
    sourceLabelOf,
    DV_FOCUS_ROLES
  };


  window.LuanVanShared = window.LuanDaiVanEngine;


  if (
    document.readyState === "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      init
    );

  }

  else {

    init();

  }

})();
