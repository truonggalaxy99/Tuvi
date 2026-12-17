/* =========================================================
   LUAN-CUNG.JS

   Panel luận giải từng cung:
   - Thu gọn / mở
   - Click tên cung trên lá → kéo xuống mục luận
   - Mệnh: MenhVtlSynthRules (đủ lớp then)
   - 11 cung còn lại: CungVtlSynthRules (cùng mô típ khớp + lời bình)
========================================================= */

(() => {
  "use strict";


  const PALACE_ORDER = [
    "MỆNH",
    "PHỤ MẪU",
    "PHÚC ĐỨC",
    "ĐIỀN TRẠCH",
    "QUAN LỘC",
    "NÔ BỘC",
    "THIÊN DI",
    "TẬT ÁCH",
    "TÀI BẠCH",
    "TỬ TỨC",
    "PHU THÊ",
    "HUYNH ĐỆ"
  ];


  /*
     Gợi ý xem nhanh theo chủ đề đời thường.
     Không invent nội dung — chỉ lọc rule đã khớp theo cung + từ khóa/sao.
  */
  const TOPIC_DEFS = [
    {
      id: "cuoi",
      label: "Cưới xin",
      blurb: "Hôn nhân, vợ chồng, duyên tình trên lá.",
      palaces: ["PHU THÊ"],
      dvRole: "PHỐI",
      keywords: [
        "hôn nhân",
        "vợ chồng",
        "thê",
        "phu",
        "cưới",
        "hỉ",
        "duyên",
        "ly",
        "khắc thê",
        "khắc phu",
        "đào hoa",
        "hồng loan",
        "thiên hỷ"
      ],
      stars: [
        "Hồng Loan",
        "Thiên Hỷ",
        "Đào Hoa",
        "Hỷ Thần"
      ]
    },
    {
      id: "tai",
      label: "Tài lộc",
      blurb: "Tiền bạc, làm ăn, tiến/hao tài.",
      palaces: ["TÀI BẠCH"],
      dvRole: "TÀI",
      keywords: [
        "tài",
        "tiền",
        "lộc",
        "của",
        "làm ăn",
        "phá tài",
        "hao",
        "tiến tài",
        "giàu",
        "nghèo"
      ],
      stars: [
        "Lộc Tồn",
        "Hóa Lộc",
        "Hóa Kỵ"
      ]
    },
    {
      id: "quan",
      label: "Công danh",
      blurb: "Việc làm, đường quan, học hành.",
      palaces: ["QUAN LỘC"],
      dvRole: "QUAN",
      keywords: [
        "quan",
        "công danh",
        "việc",
        "chức",
        "học",
        "khoa",
        "thi",
        "phong",
        "quan sự"
      ],
      stars: [
        "Hóa Khoa",
        "Hóa Quyền",
        "Văn Xương",
        "Văn Khúc",
        "Thiên Khôi",
        "Thiên Việt"
      ]
    },
    {
      id: "suc",
      label: "Sức khỏe",
      blurb: "Bệnh tật, chỗ dễ tổn trên thân.",
      palaces: ["TẬT ÁCH"],
      dvRole: "TẬT",
      keywords: [
        "bệnh",
        "tật",
        "thương",
        "sức khỏe",
        "thai",
        "y",
        "đau",
        "ách"
      ],
      stars: [
        "Bệnh Phù",
        "Thiên Y",
        "Địa Giải",
        "Thiên Giải"
      ]
    },
    {
      id: "tang",
      label: "Tang gia",
      blurb: "Tang chế, khóc thương, hung hạn liên quan nhà.",
      palaces: ["TẬT ÁCH", "MỆNH"],
      dvRole: "TẬT",
      keywords: [
        "tang",
        "khóc",
        "vong",
        "chết",
        "mất",
        "tang chế",
        "điếu",
        "bạch hổ",
        "tang môn"
      ],
      stars: [
        "Tang Môn",
        "Điếu Khách",
        "Bạch Hổ",
        "Thiên Khốc",
        "Thiên Hư"
      ]
    },
    {
      id: "con",
      label: "Con cái",
      blurb: "Tử tức, nuôi dạy, chuyện con.",
      palaces: ["TỬ TỨC"],
      dvRole: "",
      keywords: [
        "con",
        "tử tức",
        "con cái",
        "thai",
        "nuôi",
        "con trai",
        "con gái"
      ],
      stars: [
        "Thai Phụ",
        "Thai",
        "Hồng Loan"
      ]
    },
    {
      id: "di",
      label: "Đi xa",
      blurb: "Xuất ngoại, đi lại, môi trường ngoài.",
      palaces: ["THIÊN DI"],
      dvRole: "DI",
      keywords: [
        "xuất ngoại",
        "đi",
        "xa",
        "bôn",
        "ngoài",
        "du lịch",
        "môi trường",
        "thiên mã"
      ],
      stars: [
        "Thiên Mã",
        "Thiên Di"
      ]
    }
  ];


  let activeTopicId = "";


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


  function getPalaceByNameMap() {

    const map = {};


    Object
      .entries(
        palaceByBranch
        || {}
      )
      .forEach(
        ([branch, name]) => {

          map[name] =
            branch;

        }
      );


    return map;

  }


  function collectStars(
    branch,
    zone = "ban"
  ) {

    const chinh =
      (
        mainStarsByBranch?.[branch]
        || []
      )
        .map(
          star => ({
            layer: "chinh",
            zone,
            branch,
            name: star.name,
            status: star.status || "",
            element: star.element || ""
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
            zone,
            branch,
            name: star.name,
            status: star.status || "",
            group: star.group || ""
          })
        );


    const luu =
      (
        window.luuNienState?.byBranch?.[branch]
        || []
      )
        .map(
          star => {

            const raw =
              String(
                star.name
                || ""
              )
                .trim();


            const name =
              raw.startsWith(
                "L."
              )
                ? raw
                : ("L." + raw);


            return {
              layer: "luu",
              zone,
              branch,
              name,
              status: "",
              group: star.group || ""
            };

          }
        );


    return [
      ...chinh,
      ...phu,
      ...luu
    ];

  }


  function getTamPhuongTuChinh(
    branch
  ) {

    if (
      typeof getRelations === "function"
    ) {

      const rel =
        getRelations(
          branch
        );


      if (
        rel?.tamPhuongTuChinh
      ) {

        return {
          ban: branch,
          tamHop:
            rel.tamHop
            || [],
          xung:
            rel.xungChieu,
          all:
            rel.tamPhuongTuChinh
        };

      }

    }


    const list =
      typeof BRANCHES !== "undefined"
        ? BRANCHES
        : [
            "Tý", "Sửu", "Dần", "Mão",
            "Thìn", "Tỵ", "Ngọ", "Mùi",
            "Thân", "Dậu", "Tuất", "Hợi"
          ];


    const index =
      list.indexOf(
        branch
      );


    if (
      index < 0
    ) {

      return {
        ban: branch,
        tamHop: [],
        xung: null,
        all: [branch]
      };

    }


    const wrap = (
      n
    ) =>
      list[
        (
          n % 12 + 12
        ) % 12
      ];


    const tamHop = [
      wrap(
        index + 4
      ),
      wrap(
        index + 8
      )
    ];


    const xung =
      wrap(
        index + 6
      );


    return {
      ban: branch,
      tamHop,
      xung,
      all: [
        branch,
        ...tamHop,
        xung
      ]
    };

  }


  function collectPalaceScope(
    branch
  ) {

    const scope =
      getTamPhuongTuChinh(
        branch
      );


    const banStars =
      collectStars(
        branch,
        "ban"
      );


    const tamStars =
      (
        scope.tamHop
        || []
      )
        .flatMap(
          b =>
            collectStars(
              b,
              "tamHop"
            )
        );


    const xungStars =
      scope.xung
        ? collectStars(
            scope.xung,
            "xung"
          )
        : [];


    const tptcStars = [
      ...banStars,
      ...tamStars,
      ...xungStars
    ];


    const giap =
      collectGiapScope(
        branch
      );


    const thienDiStars =
      scope.xung
        ? collectStars(
            scope.xung,
            "xung"
          )
        : [];


    return {
      scope,
      banStars,
      tamStars,
      xungStars,
      tptcStars,
      giap,
      thienDiStars,
      tuanTriet:
        getMenhTuanTriet(
          branch
        ),
      trangSinh:
        getMenhTrangSinh(
          branch
        ),
      nhanCung:
        getNhanCungHits(
          branch,
          banStars
        ),
      dacHam:
        getDacHamFacts(
          banStars
        )
    };

  }


  function getMenhTuanTriet(
    branch
  ) {

    const state =
      window.tuanTrietState
      || {};


    const tuan =
      state.tuan
      || [];


    const triet =
      state.triet
      || [];


    return {
      tuanOnMenh:
        tuan.includes(
          branch
        ),
      trietOnMenh:
        triet.includes(
          branch
        ),
      tuanBranches:
        [...tuan],
      trietBranches:
        [...triet]
    };

  }


  function getMenhTrangSinh(
    branch
  ) {

    const from94 =
      (
        window.tuvi94?.byBranch?.[branch]
        || []
      ).find(
        star =>
          star.group === "Vòng Tràng Sinh"
      );


    if (
      from94?.name
    ) {

      return from94.name;

    }


    const footer =
      document.querySelector(
        `.palace[data-branch="${branch}"] .palace-footer .footer-center`
      );


    const text =
      footer?.textContent?.trim();


    return text
      || null;

  }


  /*
     Nhân cung theo Vũ Tài Lục (tr.63) — bảng ghi rõ vài sao;
     phần còn lại sách nói thất lạc, không bịa thêm.
  */

  const NHAN_CUNG_BY_STAR = {
    "THIÊN TƯỚNG": [
      "Thìn",
      "Tuất"
    ],
    "THẤT SÁT": [
      "Thìn",
      "Hợi"
    ],
    "THIÊN LƯƠNG": [
      "Tỵ"
    ],
    "THIÊN CƠ": [
      "Tỵ"
    ],
    "PHÁ QUÂN": [
      "Tỵ",
      "Thân"
    ],
    "VŨ KHÚC": [
      "Thân"
    ]
  };


  const STATUS_LABELS = {
    M: "Miếu",
    V: "Vượng",
    Đ: "Đắc",
    B: "Bình",
    H: "Hãm"
  };


  function statusLabel(
    status
  ) {

    return STATUS_LABELS[status]
      || status
      || "";

  }


  function isMieuVuongStatus(
    status
  ) {

    return (
      status === "M"
      ||
      status === "V"
    );

  }


  function getGiapBranches(
    branch
  ) {

    if (
      typeof getRelations === "function"
    ) {

      const rel =
        getRelations(
          branch
        );


      if (
        rel?.giapCung?.length
      ) {

        return [
          ...rel.giapCung
        ];

      }

    }


    const list =
      typeof BRANCHES !== "undefined"
        ? BRANCHES
        : [
            "Tý", "Sửu", "Dần", "Mão",
            "Thìn", "Tỵ", "Ngọ", "Mùi",
            "Thân", "Dậu", "Tuất", "Hợi"
          ];


    const index =
      list.indexOf(
        branch
      );


    if (
      index < 0
    ) {

      return [];

    }


    const wrap = (
      n
    ) =>
      list[
        (
          n % 12 + 12
        ) % 12
      ];


    return [
      wrap(
        index - 1
      ),
      wrap(
        index + 1
      )
    ];

  }


  function collectGiapScope(
    branch
  ) {

    const branches =
      getGiapBranches(
        branch
      );


    const sideStars =
      branches.map(
        b => ({
          branch: b,
          stars:
            collectStars(
              b,
              "giap"
            )
        })
      );


    const stars =
      sideStars.flatMap(
        side =>
          side.stars
      );


    const CAT_GIAP = [
      "Tả Phù",
      "Hữu Bật",
      "Thiên Khôi",
      "Thiên Việt",
      "Văn Xương",
      "Văn Khúc",
      "Thái Dương",
      "Thái Âm",
      "Tử Vi",
      "Thiên Phủ",
      "Hóa Khoa",
      "Hóa Quyền",
      "Hóa Lộc",
      "Lộc Tồn"
    ];


    const SAT_GIAP = [
      "Kình Dương",
      "Đà La",
      "Hỏa Tinh",
      "Linh Tinh",
      "Địa Không",
      "Địa Kiếp",
      "Hóa Kỵ"
    ];


    const names =
      starNamesSet(
        stars
      );


    return {
      branches,
      sideStars,
      stars,
      names,
      catStars:
        CAT_GIAP.filter(
          name =>
            names.has(
              normalizeStarName(
                name
              )
            )
        ),
      satStars:
        SAT_GIAP.filter(
          name =>
            names.has(
              normalizeStarName(
                name
              )
            )
        )
    };

  }


  function getNhanCungHits(
    branch,
    banStars
  ) {

    return (
      banStars
      || []
    )
      .filter(
        star =>
          star.layer === "chinh"
      )
      .filter(
        star => {

          const key =
            normalizeStarName(
              star.name
            );


          const lands =
            NHAN_CUNG_BY_STAR[key]
            || [];


          return lands.includes(
            branch
          );

        }
      )
      .map(
        star =>
          star.name
      );

  }


  function getDacHamFacts(
    banStars
  ) {

    const chinh =
      (
        banStars
        || []
      ).filter(
        star =>
          star.layer === "chinh"
      );


    const detail =
      chinh.map(
        star => ({
          name: star.name,
          status: star.status || "",
          label:
            statusLabel(
              star.status
            )
        })
      );


    return {
      detail,
      line:
        detail.length
          ? detail
              .map(
                item =>
                  item.label
                    ? `${item.name} (${item.label})`
                    : item.name
              )
              .join(", ")
          : "vô chính diệu",
      hasMieuVuong:
        detail.some(
          item =>
            isMieuVuongStatus(
              item.status
            )
        ),
      hasHam:
        detail.some(
          item =>
            isHamStatus(
              item.status
            )
        )
    };

  }


  function starNamesSet(
    stars
  ) {

    return new Set(
      stars.map(
        star =>
          normalizeStarName(
            star.name
          )
      )
    );

  }


  function hasAny(
    set,
    names
  ) {

    return (
      names
      || []
    ).some(
      name =>
        set.has(
          normalizeStarName(
            name
          )
        )
    );

  }


  function hasAllGroups(
    set,
    groups
  ) {

    return (
      groups
      || []
    ).every(
      group =>
        hasAny(
          set,
          group
        )
    );

  }


  function isHamStatus(
    status
  ) {

    return (
      status === "H"
      ||
      status === "B"
    );

  }


  function formatStarShort(
    star
  ) {

    return star.status
      ? `${star.name} (${star.status})`
      : star.name;

  }


  function buildFacts(
    palaceName,
    branch,
    stars,
    menhScope = null
  ) {

    const banStars =
      menhScope?.banStars
      || stars;


    const chinh =
      banStars
        .filter(
          star =>
            star.layer === "chinh"
        )
        .map(
          formatStarShort
        );


    const phu =
      banStars
        .filter(
          star =>
            star.layer === "phu"
        )
        .map(
          star =>
            star.name
        );


    const luu =
      banStars
        .filter(
          star =>
            star.layer === "luu"
        )
        .map(
          star =>
            star.name
        );


    const genderRaw =
      window.birthChartState?.gender
      ||
      "Nam";


    const gender =
      genderRaw === "Nữ"
        ? "Nữ"
        : "Nam";


    const scope =
      menhScope?.scope
      || null;


    const tptcChinh =
      (
        menhScope?.tptcStars
        || []
      )
        .filter(
          star =>
            star.layer === "chinh"
            &&
            star.zone !== "ban"
        )
        .map(
          star =>
            `${formatStarShort(star)}@${star.branch}`
        );


    const tuanTriet =
      menhScope?.tuanTriet
      ||
      getMenhTuanTriet(
        branch
      );


    const trangSinh =
      menhScope?.trangSinh
      ??
      getMenhTrangSinh(
        branch
      );


    const isThan =
      Boolean(
        document
          .querySelector(
            `.palace[data-branch="${branch}"] .than-marker`
          )
      );


    const dacHam =
      menhScope?.dacHam
      ||
      getDacHamFacts(
        banStars
      );


    const giap =
      menhScope?.giap
      ||
      collectGiapScope(
        branch
      );


    const nhanCung =
      menhScope?.nhanCung
      ||
      getNhanCungHits(
        branch,
        banStars
      );


    const voChinhDieu =
      banStars.filter(
        star =>
          star.layer === "chinh"
      ).length === 0;


    const thienDiChinh =
      (
        menhScope?.thienDiStars
        || []
      )
        .filter(
          star =>
            star.layer === "chinh"
        )
        .map(
          formatStarShort
        );


    return {
      palaceName,
      branch,
      chinh,
      phu,
      luu,
      gender,
      scope,
      tptcChinh,
      tuanTriet,
      trangSinh,
      dacHam,
      giap,
      nhanCung,
      voChinhDieu,
      thienDiChinh,
      isMenh:
        palaceName === "MỆNH",
      isThan,
      thanDong:
        isThan
    };

  }


  function getRulesForPalace(
    palaceName
  ) {

    if (
      palaceName === "MỆNH"
    ) {

      return window.MenhVtlSynthRules?.MENH_RULES
        || [];

    }


    return window.CungVtlSynthRules?.BY_PALACE?.[palaceName]?.rules
      || [];

  }


  function getPalaceSynthMeta(
    palaceName
  ) {

    if (
      palaceName === "MỆNH"
    ) {

      return {
        sourceBook:
          window.MenhVtlSynthRules?.SOURCE?.book
          || "",
        hoaGiai:
          window.MenhVtlSynthRules?.HOA_GIAI?.text
          || "",
        note:
          window.MenhVtlSynthRules?.COVERAGE?.note
          || ""
      };

    }


    const block =
      window.CungVtlSynthRules?.BY_PALACE?.[palaceName]
      || {};


    return {
      sourceBook:
        window.CungVtlSynthRules?.SOURCE?.book
        || "",
      hoaGiai:
        window.CungVtlSynthRules?.HOA_GIAI?.text
        || "",
      note:
        block.note
        || window.CungVtlSynthRules?.COVERAGE?.note
        || ""
    };

  }


  function matchRules(
    facts,
    banStars,
    tptcStars
  ) {

    const matched = [];


    const namesBan =
      starNamesSet(
        banStars
      );


    const namesTptc =
      starNamesSet(
        tptcStars
        || banStars
      );


    /*
       Khớp sao theo mô típ Mệnh:
       - anyStars / nhóm neo: trong bản cung
       - hội/chiếu còn lại: tam phương tứ chính
       - Tuần/Triệt, Tràng Sinh, giáp, đắc/hãm, VCD dùng chung matcher
    */

    const palaceRules =
      getRulesForPalace(
        facts.palaceName
      );


    if (
      !palaceRules.length
    ) {

      matched.push({
        type: "phase-note",
        title: "Phạm vi nghiên cứu",
        pages: "—",
        severity: "ref",
        text:
          `Cung ${facts.palaceName} chưa nạp rule tổng hợp. Chỉ giữ quan sát kỹ thuật trên lá.`,
        source: "SYS"
      });


      return matched;

    }


    palaceRules.forEach(
        rule => {

          const when =
            rule.when
            || {};


          if (
            when.gender
            &&
            when.gender
            !==
            facts.gender
          ) {

            return;

          }


          if (
            when.branches
            &&
            !when.branches.includes(
              facts.branch
            )
          ) {

            return;

          }


          if (
            when.tuanOnMenh
            &&
            !facts.tuanTriet?.tuanOnMenh
          ) {

            return;

          }


          if (
            when.trietOnMenh
            &&
            !facts.tuanTriet?.trietOnMenh
          ) {

            return;

          }


          if (
            when.anyVoidOnMenh
            &&
            !(
              facts.tuanTriet?.tuanOnMenh
              ||
              facts.tuanTriet?.trietOnMenh
            )
          ) {

            return;

          }


          if (
            when.trangSinh
          ) {

            const stages =
              Array.isArray(
                when.trangSinh
              )
                ? when.trangSinh
                : [
                    when.trangSinh
                  ];


            const stage =
              normalizeStarName(
                facts.trangSinh
                || ""
              );


            const ok =
              stages.some(
                name =>
                  normalizeStarName(
                    name
                  )
                  ===
                  stage
              );


            if (!ok) {
              return;
            }

          }


          if (
            when.voChinhDieu
            &&
            !facts.voChinhDieu
          ) {

            return;

          }


          if (
            when.thanDong === true
            &&
            !facts.thanDong
          ) {

            return;

          }


          if (
            when.thanDong === false
            &&
            facts.thanDong
          ) {

            return;

          }


          if (
            when.requireMieuVuong
            &&
            !facts.dacHam?.hasMieuVuong
          ) {

            return;

          }


          if (
            when.anyNhanCung
            &&
            !(
              facts.nhanCung
              &&
              facts.nhanCung.length
            )
          ) {

            return;

          }


          if (
            when.nhanCungStars
          ) {

            const hits =
              new Set(
                (
                  facts.nhanCung
                  || []
                ).map(
                  name =>
                    normalizeStarName(
                      name
                    )
                )
              );


            const ok =
              when.nhanCungStars.some(
                name =>
                  hits.has(
                    normalizeStarName(
                      name
                    )
                  )
              );


            if (!ok) {
              return;
            }

          }


          if (
            when.giapAnyStars
          ) {

            const giapNames =
              facts.giap?.names
              ||
              new Set();


            if (
              !hasAny(
                giapNames,
                when.giapAnyStars
              )
            ) {

              return;

            }

          }


          if (
            when.giapSplitPairs
          ) {

            const sides =
              facts.giap?.sideStars
              || [];


            if (
              sides.length < 2
            ) {

              return;

            }


            const sideSets =
              sides.map(
                side =>
                  starNamesSet(
                    side.stars
                    || []
                  )
              );


            const [groupA, groupB] =
              when.giapSplitPairs;


            const ok =
              (
                hasAny(
                  sideSets[0],
                  groupA
                )
                &&
                hasAny(
                  sideSets[1],
                  groupB
                )
              )
              ||
              (
                hasAny(
                  sideSets[0],
                  groupB
                )
                &&
                hasAny(
                  sideSets[1],
                  groupA
                )
              );


            if (!ok) {
              return;
            }

          }


          const scopeMode =
            when.scope
            || "tptc";


          const namesCompanion =
            scopeMode === "ban"
              ? namesBan
              : namesTptc;


          if (
            when.anyStars
            &&
            !hasAny(
              namesBan,
              when.anyStars
            )
          ) {

            return;

          }


          if (
            when.anyStarsTptc
            &&
            !hasAny(
              namesTptc,
              when.anyStarsTptc
            )
          ) {

            return;

          }


          let usedChieu =
            Boolean(
              when.anyStarsTptc
              &&
              hasAny(
                namesTptc,
                when.anyStarsTptc
              )
              &&
              !hasAny(
                namesBan,
                when.anyStarsTptc
              )
            );


          if (
            when.requireAllGroups
          ) {

            const groups =
              when.requireAllGroups;


            /*
               Nhóm đầu: neo tại Mệnh (thường là chính tinh thủ).
               Nhóm sau: được phép ở tam phương / đối cung.
            */

            if (
              !hasAny(
                namesBan,
                groups[0]
                || []
              )
            ) {

              return;

            }


            const rest =
              groups.slice(
                1
              );


            if (
              rest.length
            ) {

              const ok =
                rest.every(
                  group =>
                    hasAny(
                      namesCompanion,
                      group
                    )
                );


              if (!ok) {
                return;
              }


              usedChieu =
                usedChieu
                ||
                rest.some(
                  group =>
                    hasAny(
                      namesTptc,
                      group
                    )
                    &&
                    !hasAny(
                      namesBan,
                      group
                    )
                );

            }

          }


          if (
            rule.requireHam
          ) {

            const ham =
              banStars.some(
                star =>
                  star.layer === "chinh"
                  &&
                  isHamStatus(
                    star.status
                  )
              );


            if (!ham) {
              return;
            }

          }


          const src =
            rule.source
            || "MENH";


          const severity =
            rule.severity
            || "info";


          const rid =
            String(
              rule.id
              || ""
            );


          const palaceShort =
            facts.palaceName;


          const title =
            /VOID|TUAN|TRIET/.test(
              rid
            )
              ? `Luận ${palaceShort} (Tuần/Triệt · Không Vong)`
              : /-VTS-|VTS-/.test(
                  rid
                )
                ? `Luận ${palaceShort} (Vòng Tràng Sinh)`
                : /-DH-|DH-/.test(
                    rid
                  )
                  ? `Luận ${palaceShort} (Đắc/Hãm)`
                  : /-VCD-|VCD-/.test(
                      rid
                    )
                    ? `Luận ${palaceShort} (Vô chính diệu)`
                    : /-GIAP-|GIAP-/.test(
                        rid
                      )
                      ? `Luận ${palaceShort} (Cung giáp)`
                      : /-THAN-|THAN-/.test(
                          rid
                        )
                        ? `Luận ${palaceShort} (Thân)`
                        : /-NC-|NC-/.test(
                            rid
                          )
                          ? `Luận ${palaceShort} (Nhân cung)`
                          : src === "QNB"
                            ? `Luận ${palaceShort} (QNB)`
                            : src === "VTL+QNB"
                              ? `Luận ${palaceShort} (hai nguồn)`
                              : `Luận ${palaceShort} (Vũ Tài Lục)`;


          matched.push({
            type: "palace-synth",
            id: rid,
            title,
            pages: rule.pages,
            severity,
            text: rule.text,
            source: src,
            when:
              rule.when
              || {},
            requireHam:
              !!rule.requireHam,
            locus:
              usedChieu
                ? "chieu"
                : "thu",
            priority:
              scoreRulePriority(
                rule,
                severity,
                usedChieu
              )
          });

        }
      );


    matched.sort(
      (a, b) =>
        (
          b.priority
          || 0
        )
        -
        (
          a.priority
          || 0
        )
    );


    return matched;

  }


  function scoreRulePriority(
    rule,
    severity,
    usedChieu
  ) {

    const id =
      String(
        rule.id
        || ""
      );


    let score =
      0;


    if (
      severity === "hung"
    ) {

      score +=
        100;

    }

    else if (
      severity === "info"
    ) {

      score +=
        40;

    }

    else {

      score +=
        10;

    }


    if (
      /PHA-ACT|THAT|QNB-0[789]|QNB-1[012]|CUC-1[012]|TV-0[2345]|TS-0[23]|PQ-0[34]|VOID-0[134679]|VTS-0[3489]|VCD-0[1456]|GIAP-0[789]|THAN-04|NC-0[1-7]|DH-03|VOID-01|VTS-02|GIAP-0[23]|DH-02|ST-\d+S/.test(
        id
      )
    ) {

      score +=
        25;

    }


    if (
      /CUC-0|HOP-/.test(
        id
      )
    ) {

      score +=
        8;

    }


    if (
      usedChieu
      &&
      severity === "hung"
    ) {

      score +=
        6;

    }


    if (
      rule.source === "QNB"
      &&
      severity === "hung"
    ) {

      score +=
        4;

    }


    return score;

  }


  function uniqueTexts(
    items,
    limit
  ) {

    const seen = new Set();
    const out = [];


    const ranked = [
      ...items
    ].sort(
      (a, b) =>
        (
          b.priority
          || 0
        )
        -
        (
          a.priority
          || 0
        )
    );


    for (
      const item of ranked
    ) {

      const text =
        String(
          item.text
          || ""
        )
          .replace(
            /\s+/g,
            " "
          )
          .trim();


      if (
        !text
        ||
        seen.has(
          text
        )
      ) {

        continue;

      }


      seen.add(
        text
      );


      out.push(
        text
      );


      if (
        out.length >= limit
      ) {

        break;

      }

    }


    return out;

  }


  function joinProse(
    parts
  ) {

    return parts
      .filter(
        Boolean
      )
      .map(
        part => {

          const t =
            part.trim();


          return /[.!?…]$/.test(
            t
          )
            ? t
            : `${t}.`;

        }
      )
      .join(
        " "
      );

  }


  const CUNG_LOI_BINH_MEANING = {
    "MỆNH": "tính cách và gốc số của bạn",
    "THIÊN DI": "đi lại, giao tiếp, môi trường bên ngoài",
    "QUAN LỘC": "công việc, đường công danh",
    "TÀI BẠCH": "tiền bạc, cách kiếm và giữ của",
    "PHU THÊ": "hôn nhân, vợ chồng",
    "PHÚC ĐỨC": "phúc khí, chỗ được hưởng và nghỉ ngơi",
    "PHỤ MẪU": "quan hệ với cha mẹ",
    "NÔ BỘC": "bạn bè, người đi cùng, cấp dưới",
    "ĐIỀN TRẠCH": "nhà cửa, đất đai",
    "TẬT ÁCH": "sức khỏe, bệnh tật, chỗ dễ tổn",
    "HUYNH ĐỆ": "anh chị em, bạn thân",
    "TỬ TỨC": "con cái",
  };


  function toPlainSpeak(
    raw
  ) {

    if (
      window.TuviPlain?.speak
    ) {

      return window.TuviPlain.speak(
        raw
      );

    }


    if (
      !raw
      ||
      typeof raw !== "string"
    ) {

      return raw
        || "";

    }


    let s =
      raw;


    const swaps = [
      [/vô chính diệu/gi, "không có sao chính"],
      [/chính tinh thủ/gi, "sao chính đóng ở"],
      [/thủ cung/gi, "đóng ở cung"],
      [/thủ (?!cung)/gi, "đóng ở "],
      [/hãm địa/gi, "đang yếu"],
      [/ở hãm địa/gi, "đang yếu"],
      [/miếu vượng/gi, "đang mạnh"],
      [/nhập miếu/gi, "đang mạnh"],
      [/miếu\/vượng/gi, "đang mạnh"],
      [/đắc địa/gi, "ở chỗ khá"],
      [/bình hòa/gi, "trung bình"],
      [/tam phương tứ chính/gi, "các cung liên đới quanh đây"],
      [/tam hợp/gi, "nhóm cung liên đới"],
      [/đối cung/gi, "cung đối diện"],
      [/hội\/chiếu|hội chiếu|chiếu\/hội/gi, "ảnh hưởng từ các cung liên quan"],
      [/sao hội\/chiếu|sao hội|sao chiếu/gi, "sao ảnh hưởng từ xung quanh"],
      [/cát tinh|tổ hợp sao cát/gi, "sao tốt"],
      [/sát tinh|hung tinh|tổ hợp sao hung/gi, "sao xấu"],
      [/Tứ Sát/gi, "Kình, Đà, Hỏa, Linh"],
      [/án ngữ/gi, "bị chặn"],
      [/Tuần Trung Không Vong/gi, "Tuần"],
      [/Triệt Lộ Không Vong/gi, "Triệt"],
      [/Không Vong/gi, "bị chặn"],
      [/cường cung then/gi, "cung quan trọng"],
      [/then chốt|điểm then/gi, "điểm quan trọng"],
      [/phú nôm/gi, ""],
      [/đơn thủ/gi, "đứng một mình"],
      [/đôn thủ/gi, "đứng một mình"],
      [/hình khắc/gi, "dễ xung khắc, tổn hại"],
      [/khắc thê/gi, "dễ khắc vợ"],
      [/khắc phu/gi, "dễ khắc chồng"],
      [/ly dò|ly dị/gi, "dễ ly tán"],
      [/bôn ba|bôn tẩu/gi, "phải chạy vất vả"],
      [/lao tâm khổ tứ/gi, "lo lắng nhiều"],
      [/toại tâm/gi, "vừa ý"],
      [/hiển đạt/gi, "thành đạt"],
      [/thanh bần/gi, "nghèo"],
      [/cơ đồ/gi, "của cải, sự nghiệp"],
      [/âm đức/gi, "phúc đức"],
      [/không nói giảm|không tô hồng|không nói nhẹ|không tô\s*['"]?vẫn ổn['"]?/gi, ""],
      [/không chỉ nhìn tên sao rồi kết luận tốt\.?/gi, ""],
      [/sao tốt cứu và được hóa giải phần nào mới được nói là gỡ được,?/gi, ""],
      [/giữ đúng mức sách[,.]?/gi, "nói thẳng như sách"],
      [/kết phúc từ tên sao suông/gi, "chỉ nhìn tên sao rồi kết luận tốt"],
      [/mặt khó lộ trước|phần khó hiện ra trước/gi, "phần khó thường lộ ra trước"],
      [/hãm\/bình/gi, "đang yếu hoặc trung bình"],
      [/nếu hãm\.?/gi, "nếu đang yếu"],
      [/\bhãm\b/gi, "đang yếu"],
      [/hóa cát chưa toàn/gi, "điểm tốt chưa trọn"],
      [/thêm sát thì hung/gi, "thêm sao xấu thì càng nặng"],
      [/cát cứu/gi, "sao tốt cứu"],
      [/chế hóa/gi, "được hóa giải phần nào"],
      [/nói gỡ/gi, "nói là gỡ được"],
      [/đại phú ông|đại phú/gi, "giàu lớn"],
      [/xem trọng giá trị đồng tiền/gi, "xem trọng tiền bạc"],
      [/đầu óc kinh tế/gi, "biết tính toán tiền bạc"],
      [/tay trắng làm nên/gi, "tự thân lập nghiệp"],
      [/dễ tụ dễ tán/gi, "tiền vào rồi cũng dễ mất"],
      [/gian nan vất vả/gi, "khó khăn vất vả"],
      [/cuộc sống quá gian khổ/gi, "cuộc sống rất khổ"],
      [/không thiếu tiền tiêu xài/gi, "thường không thiếu tiền tiêu"],
      [/khéo quản lý tiền bạc/gi, "biết giữ và xài tiền"],
      [/vận dụng tiền bạc/gi, "dùng tiền"],
      [/nhân tố kinh tế/gi, "chuyện tiền bạc"],
      [/mệnh vận/gi, "đường đời"],
      [/lai nhân/gi, "cách kiếm tiền"],
      [/khí xấu/gi, "khí xấu"],
      [/LUẬN [A-ZÀ-Ỹ ]+\([^)]+\)\s*·\s*TR\.\S+/gi, ""],
      [/Viết lại theo ý sách\.?/gi, ""],
      [/theo ý sách/gi, ""],
      [/^[A-ZÀ-Ỹ][A-ZÀ-ỸĂÂÊÔƠƯĐ ]{2,40}:\s*/u, ""],
      [/ — /g, ". "],
      [/ – /g, ", "],
      [/\.\s*\./g, "."],
      [/,\s*,/g, ","],
    ];


    swaps.forEach(
      ([
        re,
        to
      ]) => {

        s =
          s.replace(
            re,
            to
          );

      }
    );


    s =
      s
        .replace(
          /bị\s+bị\s+/gi,
          "bị "
        )
        .replace(
          /đang\s+đang\s+/gi,
          "đang "
        )
        .replace(
          /\s{2,}/g,
          " "
        )
        .replace(
          /\s+([,.])/g,
          "$1"
        )
        .replace(
          /,\./g,
          "."
        )
        .replace(
          /^[.\s,;:]+/,
          ""
        )
        .replace(
          /\s+\./g,
          "."
        )
        .trim();


    if (
      s
    ) {

      s =
        s.replace(
          /(^|[.!?…]\s+)([a-zăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ])/giu,
          (
            _m,
            lead,
            ch
          ) =>
            lead
            +
            ch.toUpperCase()
        );

    }


    if (
      s
      &&
      !/[.!?…]$/.test(
        s
      )
    ) {

      s +=
        ".";

    }


    return s;

  }


  function sourceLabelOf(
    item
  ) {

    const src =
      item.source
      || "";


    if (
      src === "QNB"
    ) {

      return `Quách Ngọc Bội (Toàn Thư)${
        item.pages
          ? ` · tr.${item.pages}`
          : ""
      }`;

    }


    if (
      src === "VTL"
      ||
      src === "MENH"
    ) {

      return `Vũ Tài Lục${
        item.pages
          ? ` · tr.${item.pages}`
          : ""
      }`;

    }


    return src
      || "Sách tử vi";

  }


  function starsFromText(
    raw
  ) {

    if (
      !raw
    ) {

      return [];

    }


    const known = [
      "Tử Vi",
      "Thiên Cơ",
      "Thái Dương",
      "Vũ Khúc",
      "Thiên Đồng",
      "Liêm Trinh",
      "Thiên Phủ",
      "Thái Âm",
      "Tham Lang",
      "Cự Môn",
      "Thiên Tướng",
      "Thiên Lương",
      "Thất Sát",
      "Phá Quân",
      "Kình Dương",
      "Đà La",
      "Hỏa Tinh",
      "Linh Tinh",
      "Địa Không",
      "Địa Kiếp",
      "Hóa Lộc",
      "Hóa Quyền",
      "Hóa Khoa",
      "Hóa Kỵ",
      "Văn Xương",
      "Văn Khúc",
      "Tả Phù",
      "Hữu Bật",
      "Thiên Khôi",
      "Thiên Việt",
      "Lộc Tồn",
      "Thiên Mã",
      "Hồng Loan",
      "Thiên Hỷ",
      "Đào Hoa",
      "Hoa Cái",
      "Cô Thần",
      "Quả Tú",
      "Thiên Hình",
      "Thiên Y",
      "Long Trì",
      "Phượng Các",
      "Tam Thai",
      "Bát Tọa",
      "Ân Quang",
      "Thiên Quý"
    ];


    return known.filter(
      name =>
        new RegExp(
          name,
          "i"
        ).test(
          raw
        )
    );

  }


  function buildRuleHeading(
    item,
    facts
  ) {

    const palace =
      facts.palaceName;


    const when =
      item.when
      || {};


    let stars =
      when.anyStars
      || when.anyStarsTptc
      || [];


    if (
      !stars.length
    ) {

      stars =
        starsFromText(
          item.text
        );

    }


    if (
      when.thanDong === true
    ) {

      return `Cung Thân đồng cung với cung ${palace}`;

    }


    if (
      item.requireHam
      ||
      when.requireHam
    ) {

      return stars.length
        ? `${stars.join(", ")} ở cung ${palace} đang yếu`
        : `Sao chính ở cung ${palace} đang yếu`;

    }


    if (
      when.requireMieuVuong
    ) {

      return stars.length
        ? `${stars.join(", ")} ở cung ${palace} đang mạnh`
        : `Sao chính ở cung ${palace} đang mạnh`;

    }


    if (
      when.anyVoidOnMenh
      ||
      when.tuanOnMenh
      ||
      when.trietOnMenh
    ) {

      return stars.length
        ? `${stars.join(", ")} ở cung ${palace} bị Tuần/Triệt chặn`
        : `Cung ${palace} bị Tuần/Triệt chặn`;

    }


    if (
      when.gender === "Nữ"
    ) {

      return stars.length
        ? `Với lá nữ: ${stars.join(", ")} ở cung ${palace}`
        : `Với lá nữ, cung ${palace}`;

    }


    if (
      when.gender === "Nam"
    ) {

      return stars.length
        ? `Với lá nam: ${stars.join(", ")} ở cung ${palace}`
        : `Với lá nam, cung ${palace}`;

    }


    if (
      item.locus === "chieu"
      &&
      stars.length
    ) {

      return `${stars.join(", ")} ảnh hưởng tới cung ${palace}`;

    }


    if (
      stars.length
    ) {

      return `${stars.join(", ")} ở cung ${palace}`;

    }


    if (
      /Tuần|Triệt|bị chặn/i.test(
        item.text || ""
      )
    ) {

      return `Cung ${palace} bị Tuần/Triệt chặn`;

    }


    if (
      item.severity === "hung"
    ) {

      return `Điểm cần lưu ý ở cung ${palace}`;

    }


    if (
      item.severity === "info"
    ) {

      return `Điểm thuận ở cung ${palace}`;

    }


    return `Gợi ý về cung ${palace}`;

  }


  function shortPlain(
    raw,
    maxLen = 140
  ) {

    let s =
      toPlainSpeak(
        raw
      )
        .replace(
          /\s+/g,
          " "
        )
        .trim();


    const cut =
      s.match(
        /^(.+?[.!?…])(?:\s|$)/
      );


    if (
      cut
    ) {

      s =
        cut[1];

    }


    if (
      s.length > maxLen
    ) {

      const soft =
        s.slice(
          0,
          maxLen
        );


      const at =
        Math.max(
          soft.lastIndexOf(
            ","
          ),
          soft.lastIndexOf(
            " "
          )
        );


      s =
        (
          at > 60
            ? soft.slice(
              0,
              at
            )
            : soft
        ).trim()
        +
        "…";

    }


    return s;

  }


  function isInstructionRule(
    item
  ) {

    if (
      item?.severity === "ref"
    ) {

      return true;

    }


    const text =
      String(
        item?.text
        || ""
      );


    return /xem chính tinh|không kết từ một ô|sao thủ phải ở|chỉ là cách xem|viết lại theo ý sách/i
      .test(
        text
      );

  }


  function plainStarNotes(
    facts
  ) {

    const book =
      window.VtlStarPlain?.stars
      || {};


    const names =
      facts.chinh?.length
        ? facts.chinh
        : [];


    const keys =
      Object.keys(
        book
      );


    return names
      .map(
        raw => {

          const base =
            String(
              raw
            )
              .replace(
                /\s*\([^)]*\)\s*$/,
                ""
              )
              .trim();


          const key =
            keys.find(
              item =>
                item.toLocaleLowerCase(
                  "vi-VN"
                )
                ===
                base.toLocaleLowerCase(
                  "vi-VN"
                )
            );


          return key
            ? `${key}: ${book[key]}`
            : "";

        }
      )
      .filter(
        Boolean
      )
      .slice(
        0,
        3
      );

  }


  function buildLoiBinh(
    matched,
    facts
  ) {

    const palaceName =
      facts.palaceName;


    const meaning =
      CUNG_LOI_BINH_MEANING[palaceName]
      || "phần đời đang xét";


    const specific =
      matched.filter(
        item =>
          !isInstructionRule(
            item
          )
      );


    const hung =
      uniqueTexts(
        specific.filter(
          item =>
            item.severity === "hung"
        ),
        2
      ).map(
        text =>
          shortPlain(
            text,
            220
          )
      );


    const info =
      uniqueTexts(
        specific.filter(
          item =>
            item.severity === "info"
        ),
        2
      ).map(
        text =>
          shortPlain(
            text,
            220
          )
      );


    const parts = [];


    const chinhLine =
      facts.chinh?.length
        ? facts.chinh.join(", ")
        : "không có sao chính";


    const bright =
      facts.dacHam?.line
        ? ` Mức sáng: ${facts.dacHam.line}.`
        : "";


    let open =
      `Cung ${palaceName} nói về ${meaning}. Sao chính ở cung này: ${chinhLine}.${bright}`;


    if (
      facts.thanDong
    ) {

      open +=
        " Thân cũng đóng ở đây, nên phần này dễ ảnh hưởng trực tiếp tới đời sống hàng ngày.";

    }


    if (
      facts.tuanTriet?.tuanOnMenh
      ||
      facts.tuanTriet?.trietOnMenh
    ) {

      open +=
        " Cung đang bị Tuần/Triệt chặn nên sức sao bị hạn chế, diễn biến thường chậm hoặc phải cố nhiều hơn.";

    }


    if (
      facts.gender === "Nữ"
      &&
      (
        palaceName === "PHU THÊ"
        ||
        palaceName === "PHÚC ĐỨC"
        ||
        palaceName === "TỬ TỨC"
      )
    ) {

      open +=
        " Với lá nữ, đây là một trong những cung nên đọc kỹ (chồng/vợ, phúc, con).";

    }

    else if (
      facts.gender === "Nam"
      &&
      (
        palaceName === "TÀI BẠCH"
        ||
        palaceName === "QUAN LỘC"
        ||
        palaceName === "THIÊN DI"
      )
    ) {

      open +=
        " Với lá nam, đây là một trong những cung quan trọng (tiền, việc làm, bên ngoài), nên đọc cùng Mệnh.";

    }


    parts.push(
      open
    );


    plainStarNotes(
      facts
    ).forEach(
      note =>
        parts.push(
          note
        )
    );


    if (
      hung.length
    ) {

      parts.push(
        `Phần khó nổi lên trước: ${hung.join(" ")}`
      );

    }


    if (
      info.length
    ) {

      parts.push(
        hung.length
          ? `Cũng có chỗ đỡ: ${info.join(" ")}`
          : `Phần thuận đang thấy: ${info.join(" ")}`
      );

    }


    if (
      !specific.length
      &&
      !plainStarNotes(
        facts
      ).length
    ) {

      parts.push(
        "Chưa khớp thêm câu sách cho đúng tổ hợp sao này. Tạm đọc theo sao chính đang đóng ở cung."
      );

    }


    return parts;

  }


  function topicById(
    id
  ) {

    return TOPIC_DEFS.find(
      t =>
        t.id === id
    )
      || null;

  }


  function textHitsTopic(
    text,
    topic
  ) {

    const hay =
      String(
        text
        || ""
      )
        .toLocaleLowerCase(
          "vi-VN"
        );


    const kwHit =
      (
        topic.keywords
        || []
      ).some(
        kw =>
          hay.includes(
            String(
              kw
            )
              .toLocaleLowerCase(
                "vi-VN"
              )
          )
      );


    if (
      kwHit
    ) {

      return true;

    }


    return (
      topic.stars
      || []
    ).some(
      star =>
        hay.includes(
          String(
            star
          )
            .toLocaleLowerCase(
              "vi-VN"
            )
        )
    );

  }


  function filterMatchedForTopic(
    matched,
    topic
  ) {

    const list =
      Array.isArray(
        matched
      )
        ? matched
        : [];


    const focused =
      list.filter(
        item => {

          if (
            !item
            ||
            item.severity === "ref"
          ) {

            return false;

          }


          return textHitsTopic(
            `${item.title || ""} ${item.text || ""}`,
            topic
          );

        }
      );


    if (
      focused.length
    ) {

      return focused;

    }


    /*
       Ít khớp từ khóa → vẫn đưa vài câu hung/info
       của đúng cung chủ đề, không trả boilerplate ref.
    */
    return list
      .filter(
        item =>
          item
          &&
          item.severity !== "ref"
      )
      .slice(
        0,
        4
      );

  }


  function collectTopicArticles(
    topic
  ) {

    const nameMap =
      getPalaceByNameMap();


    const articles = [];


    (
      topic.palaces
      || []
    ).forEach(
      palaceName => {

        const branch =
          nameMap[palaceName];


        if (
          !branch
        ) {

          return;

        }


        const palaceScope =
          collectPalaceScope(
            branch
          );


        const stars =
          palaceScope.banStars;


        const facts =
          buildFacts(
            palaceName,
            branch,
            stars,
            palaceScope
          );


        const matched =
          filterMatchedForTopic(
            matchRules(
              facts,
              stars,
              palaceScope.tptcStars
            ),
            topic
          );


        matched
          .slice(
            0,
            5
          )
          .forEach(
            item => {

              articles.push({
                kind: "cung",
                palaceName,
                branch,
                facts,
                item
              });

            }
          );

      }
    );


    const shared =
      window.LuanVanShared
      || window.LuanDaiVanEngine;


    const vanState =
      window.VanFooterEngine?.getState?.()
      || window.vanFooterState
      || null;


    if (
      topic.dvRole
      &&
      shared?.collectDvSections
      &&
      vanState?.daiVanOrigin
    ) {

      const sections =
        shared.collectDvSections(
          vanState,
          vanState.daiVanOrigin
        )
        || [];


      const sec =
        sections.find(
          s =>
            s?.role?.short === topic.dvRole
        );


      const hanRules =
        filterMatchedForTopic(
          sec?.rules
          || [],
          topic
        )
          .slice(
            0,
            4
          );


      hanRules.forEach(
        item => {

          articles.push({
            kind: "han",
            palaceName:
              sec.absPalace
              || topic.palaces[0]
              || "",
            branch:
              sec.branch
              || "",
            roleLabel:
              sec.role?.label
              || topic.dvRole,
            facts: {
              palaceName:
                sec.absPalace
                || ""
            },
            item
          });

        }
      );

    }


    return articles;

  }


  function renderTopicChipsHtml() {

    return `
      <div class="luan-topic-bar" aria-label="Gợi ý xem nhanh">
        <div class="luan-topic-bar-head">
          <span class="luan-topic-hint">Xem nhanh</span>
          <span class="luan-topic-sub">Chọn một chủ đề — chỉ sổ luận liên quan</span>
        </div>
        <div class="luan-topic-chips" role="list">
          ${
            TOPIC_DEFS.map(
              t => `
                <button
                  type="button"
                  class="luan-topic-chip${activeTopicId === t.id ? " is-active" : ""}"
                  data-luan-topic="${t.id}"
                  role="listitem"
                  aria-pressed="${activeTopicId === t.id ? "true" : "false"}"
                >${t.label}</button>
              `
            ).join("")
          }
        </div>
      </div>
      <div
        class="luan-topic-panel"
        id="luanTopicPanel"
        ${activeTopicId ? "" : "hidden"}
      ></div>
    `;

  }


  function renderTopicPanelHtml(
    topicId
  ) {

    const topic =
      topicById(
        topicId
      );


    if (
      !topic
    ) {

      return "";

    }


    const articles =
      collectTopicArticles(
        topic
      );


    const palaceLine =
      (
        topic.palaces
        || []
      ).join(
        " · "
      );


    const body =
      articles.length
        ? articles.map(
            row => {
              const tag =
                row.kind === "han"
                  ? `Hạn · ${row.roleLabel || "Đại vận"}`
                  : `Cung ${row.palaceName}${row.branch ? ` (${row.branch})` : ""}`;


              return `
                <article class="luan-rule luan-rule--${row.item.severity || "info"}">
                  <p class="luan-topic-tag">${tag}</p>
                  <h5 class="luan-rule-title">${buildRuleHeading(row.item, row.facts || {})}</h5>
                  <p class="luan-rule-body">${toPlainSpeak(row.item.text)}</p>
                  <p class="luan-rule-source">${sourceLabelOf(row.item)}</p>
                </article>
              `;
            }
          ).join("")
        : `<p class="luan-empty">Chưa khớp câu sách đủ rõ cho chủ đề này trên lá hiện tại. Có thể mở cung ${palaceLine || "liên quan"} để xem đủ.</p>`;


    const firstPalace =
      topic.palaces?.[0]
      || "";


    const firstBranch =
      getPalaceByNameMap()[firstPalace]
      || "";


    return `
      <div class="luan-topic-panel-inner">
        <div class="luan-topic-panel-head">
          <div>
            <h3 class="luan-topic-title">${topic.label}</h3>
            <p class="luan-topic-blurb">${topic.blurb}</p>
          </div>
          <button type="button" class="luan-topic-close" id="luanTopicClose">Đóng</button>
        </div>
        <div class="luan-topic-articles">
          ${body}
        </div>
        <div class="luan-topic-foot">
          <span>Nguồn chính: ${palaceLine || "—"}</span>
          ${
            firstBranch
              ? `<button type="button" class="luan-topic-open-cung" data-open-branch="${firstBranch}">Xem đủ cung ${firstPalace}</button>`
              : ""
          }
        </div>
      </div>
    `;

  }


  function applyTopic(
    topicId,
    opts
  ) {

    const topic =
      topicById(
        topicId
      );


    const mount =
      document.getElementById(
        "luanCungMount"
      );


    const panel =
      document.getElementById(
        "luanTopicPanel"
      );


    if (
      !topic
      ||
      !panel
    ) {

      return;

    }


    activeTopicId =
      topic.id;


    mount
      ?.querySelectorAll(
        ".luan-topic-chip"
      )
      .forEach(
        btn => {

          const on =
            btn.dataset.luanTopic === activeTopicId;


          btn.classList.toggle(
            "is-active",
            on
          );


          btn.setAttribute(
            "aria-pressed",
            on
              ? "true"
              : "false"
          );

        }
      );


    panel.hidden =
      false;


    panel.innerHTML =
      renderTopicPanelHtml(
        activeTopicId
      );


    panel
      .querySelector(
        "#luanTopicClose"
      )
      ?.addEventListener(
        "click",
        () =>
          clearTopic()
      );


    panel
      .querySelector(
        ".luan-topic-open-cung"
      )
      ?.addEventListener(
        "click",
        ev => {

          const branch =
            ev.currentTarget.dataset.openBranch;


          clearTopic();


          window.LuanMode?.setMode?.(
            "cung"
          );


          if (
            branch
          ) {

            setTimeout(
              () =>
                focusPalace(
                  branch
                ),
              40
            );

          }

        }
      );


    if (
      !opts
      ||
      opts.scroll !== false
    ) {

      panel.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  }


  function clearTopic() {

    activeTopicId =
      "";


    const mount =
      document.getElementById(
        "luanCungMount"
      );


    const panel =
      document.getElementById(
        "luanTopicPanel"
      );


    mount
      ?.querySelectorAll(
        ".luan-topic-chip"
      )
      .forEach(
        btn => {

          btn.classList.remove(
            "is-active"
          );


          btn.setAttribute(
            "aria-pressed",
            "false"
          );

        }
      );


    if (
      panel
    ) {

      panel.hidden =
        true;


      panel.innerHTML =
        "";

    }

  }


  function bindTopicChips(
    mount
  ) {

    mount
      .querySelectorAll(
        ".luan-topic-chip"
      )
      .forEach(
        btn => {

          btn.addEventListener(
            "click",
            () => {

              const id =
                btn.dataset.luanTopic;


              if (
                activeTopicId === id
              ) {

                clearTopic();


                return;

              }


              applyTopic(
                id
              );

            }
          );

        }
      );


    if (
      activeTopicId
    ) {

      applyTopic(
        activeTopicId,
        {
          scroll: false
        }
      );

    }

  }


  function renderPalaceCard(
    palaceName
  ) {

    const nameMap =
      getPalaceByNameMap();


    const branch =
      nameMap[palaceName];


    if (!branch) {
      return "";
    }


    const palaceScope =
      collectPalaceScope(
        branch
      );


    const stars =
      palaceScope.banStars;


    const facts =
      buildFacts(
        palaceName,
        branch,
        stars,
        palaceScope
      );


    const matched =
      matchRules(
        facts,
        stars,
        palaceScope.tptcStars
      );


    const readable =
      matched.filter(
        item =>
          !isInstructionRule(
            item
          )
      );


    const loiBinh =
      buildLoiBinh(
        readable,
        facts
      );


    const id =
      `luan-cung-${branch}`;


    const scopeLine =
      facts.scope
        ? `<p><b>Cung liên đới:</b> ${facts.scope.all.join(" − ")} (cung này ${facts.scope.ban} · nhóm ${facts.scope.tamHop.join(", ")} · đối diện ${facts.scope.xung})</p>
            <p><b>Sao ảnh hưởng từ xung quanh:</b> ${facts.tptcChinh.join(", ") || "—"}</p>`
        : "";


    const voidLine = (() => {

      const bits = [];


      if (
        facts.tuanTriet?.tuanOnMenh
      ) {

        bits.push(
          `Tuần tại ${
            (
              facts.tuanTriet.tuanBranches
              || []
            ).join("–")
            || facts.branch
          }`
        );

      }


      if (
        facts.tuanTriet?.trietOnMenh
      ) {

        bits.push(
          `Triệt tại ${
            (
              facts.tuanTriet.trietBranches
              || []
            ).join("–")
            || facts.branch
          }`
        );

      }


      return bits.length
        ? bits.join(" · ")
        : "Không";

    })();


    return `
      <details class="luan-cung-card" id="${id}" data-branch="${branch}" data-palace="${palaceName}">
        <summary class="luan-cung-summary">
          <span class="luan-cung-title">${palaceName}</span>
          <span class="luan-cung-meta">${branch}${facts.isThan ? " · THÂN" : ""}</span>
        </summary>

        <div class="luan-cung-body">

          <section class="luan-block luan-block--binh">
            <h4>Bình giải</h4>
            ${
              loiBinh.length
                ? `<div class="luan-tom-tat">
                    <h5 class="luan-rule-title">Đọc nhanh cung ${palaceName}</h5>
                    ${
                      loiBinh.map(
                        line =>
                          `<p class="luan-loi-binh">${line}</p>`
                      ).join("")
                    }
                  </div>`
                : ""
            }
            ${
              readable.length
                ? `<h5 class="luan-rule-title">Câu sách khớp lá này</h5>`
                  + readable.map(
                    item => `
                      <article class="luan-rule luan-rule--${item.severity}">
                        <h5 class="luan-rule-title">${buildRuleHeading(item, facts)}</h5>
                        <p class="luan-rule-body">${toPlainSpeak(item.text)}</p>
                        <p class="luan-rule-source">${sourceLabelOf(item)}</p>
                      </article>
                    `
                  ).join("")
                : `<p class="luan-empty">Chưa khớp thêm câu sách cho đúng tổ hợp sao này.</p>`
            }
          </section>

          <details class="luan-block luan-block--tech">
            <summary>Chi tiết kỹ thuật trên lá (xem thêm)</summary>
            <p><b>Sao chính:</b> ${facts.chinh.join(", ") || "Không có sao chính"}</p>
            <p><b>Mạnh / yếu:</b> ${facts.dacHam?.line || "—"}</p>
            <p><b>Sao phụ:</b> ${facts.phu.join(", ") || "—"}</p>
            <p><b>Sao lưu năm:</b> ${facts.luu.join(", ") || "—"}</p>
            <p><b>Thân đóng ở đây:</b> ${facts.thanDong ? "Có" : "Không"}</p>
            <p><b>Thiếu sao chính:</b> ${facts.voChinhDieu ? `Có${facts.thienDiChinh?.length ? ` · xem thêm cung đối: ${facts.thienDiChinh.join(", ")}` : ""}` : "Không"}</p>
            <p><b>Vòng Tràng Sinh:</b> ${facts.trangSinh || "—"}</p>
            <p><b>Tuần / Triệt:</b> ${voidLine}</p>
            <p><b>Hai cung bên cạnh:</b> ${(facts.giap?.branches || []).join(" − ") || "—"} · tốt: ${facts.giap?.catStars?.join(", ") || "không"} · nặng: ${facts.giap?.satStars?.join(", ") || "không"}</p>
            ${scopeLine}
          </details>

        </div>
      </details>
    `;

  }


  function ensureMount() {

    let mount =
      document.getElementById(
        "luanCungMount"
      );


    if (mount) {
      const chartColumnExisting =
        document.querySelector(
          ".chart-column"
        );
      if (
        chartColumnExisting
        &&
        mount.parentElement !== chartColumnExisting
      ) {
        const promo =
          document.getElementById(
            "chartBottomPromo"
          );
        if (promo) {
          chartColumnExisting.insertBefore(
            mount,
            promo
          );
        } else {
          chartColumnExisting.appendChild(
            mount
          );
        }
      }
      return mount;
    }


    const page =
      document.querySelector(
        ".page"
      );


    if (!page) {
      return null;
    }


    mount =
      document.createElement(
        "section"
      );


    mount.id =
      "luanCungMount";


    mount.className =
      "luan-cung-mount";


    /*
      Gắn trong chart-column (sau chart-stage).
      Community đã là sibling của chart-column trong workspace.
    */
    const chartColumn =
      page.querySelector(
        ".chart-column"
      );


    if (chartColumn) {
      const promo =
        document.getElementById(
          "chartBottomPromo"
        );
      if (promo) {
        chartColumn.insertBefore(
          mount,
          promo
        );
      } else {
        chartColumn.appendChild(
          mount
        );
      }
    }

    else {
      page.appendChild(
        mount
      );
    }


    return mount;

  }


  function renderAll() {

    const mount =
      ensureMount();


    if (!mount) {
      return;
    }


    const menhCount =
      (
        window.MenhVtlSynthRules?.MENH_RULES
        || []
      ).length;


    const otherCounts =
      Object.values(
        window.CungVtlSynthRules?.BY_PALACE
        || {}
      ).reduce(
        (sum, block) =>
          sum
          +
          (
            block?.rules?.length
            || 0
          ),
        0
      );


    const sourceLabel =
      window.CungVtlSynthRules?.SOURCE?.book
      ||
      window.MenhVtlSynthRules?.SOURCE?.book
      || "Chưa nạp rule";


    const coverageNote =
      window.CungVtlSynthRules?.COVERAGE?.note
      ||
      window.MenhVtlSynthRules?.COVERAGE?.note
      || "";


    const modeOrder = [
      "tongquan",
      "cung",
      "daivan",
      "tieuhan",
      "tieuvan",
      "luunguyet",
      "luunhat"
    ];


    const keepMode =
      modeOrder.find(
        m =>
          document.body.classList.contains(
            `luan-mode-${m}`
          )
      )
      || "cung";


    const tabLabel = {
      tongquan: "Tổng quan",
      cung: "12 cung",
      daivan: "Đại vận",
      tieuhan: "Tiểu hạn",
      tieuvan: "Tiểu vận",
      luunguyet: "Lưu nguyệt",
      luunhat: "Lưu nhật"
    };


    mount.innerHTML = `
      <div class="luan-mode-shell">
        <div class="luan-mode-tabs" role="tablist">
          ${
            modeOrder.map(
              m => `
                <button type="button" class="luan-mode-tab${keepMode === m ? " is-active" : ""}" data-luan-mode="${m}" role="tab" aria-selected="${keepMode === m ? "true" : "false"}">${tabLabel[m]}</button>
              `
            ).join("")
          }
        </div>
        <nav class="luan-path-nav" id="luanPathNav" aria-label="Đường dẫn vận hạn"></nav>
        ${renderTopicChipsHtml()}
        <div class="luan-mode-panel${keepMode === "tongquan" ? " is-active" : ""}" id="luanTongQuanPanel" data-luan-mode-panel="tongquan"${keepMode === "tongquan" ? "" : " hidden"}></div>
        <div class="luan-mode-panel${keepMode === "cung" ? " is-active" : ""}" id="luanCungPanel" data-luan-mode-panel="cung"${keepMode === "cung" ? "" : " hidden"}>
          <div class="luan-cung-panel">
            <div class="luan-cung-panel-head">
              <h2>Luận giải từng cung</h2>
              <p class="luan-cung-source">
                Đọc từng cung bằng lời dễ hiểu, vẫn bám sách (${sourceLabel}).
                Bấm tên cung trên lá để nhảy xuống phần luận tương ứng.
              </p>
              <div class="luan-cung-actions">
                <button type="button" id="luanExpandAll">Mở tất cả</button>
                <button type="button" id="luanCollapseAll">Thu gọn tất cả</button>
              </div>
            </div>
            <div class="luan-cung-list">
              ${
                PALACE_ORDER.map(
                  renderPalaceCard
                ).join("")
              }
            </div>
          </div>
        </div>
        <div class="luan-mode-panel${keepMode === "daivan" ? " is-active" : ""}" id="luanDaiVanPanel" data-luan-mode-panel="daivan"${keepMode === "daivan" ? "" : " hidden"}></div>
        <div class="luan-mode-panel${keepMode === "tieuhan" ? " is-active" : ""}" id="luanTieuHanPanel" data-luan-mode-panel="tieuhan"${keepMode === "tieuhan" ? "" : " hidden"}></div>
        <div class="luan-mode-panel${keepMode === "tieuvan" ? " is-active" : ""}" id="luanTieuVanPanel" data-luan-mode-panel="tieuvan"${keepMode === "tieuvan" ? "" : " hidden"}></div>
        <div class="luan-mode-panel${keepMode === "luunguyet" ? " is-active" : ""}" id="luanLuuNguyetPanel" data-luan-mode-panel="luunguyet"${keepMode === "luunguyet" ? "" : " hidden"}></div>
        <div class="luan-mode-panel${keepMode === "luunhat" ? " is-active" : ""}" id="luanLuuNhatPanel" data-luan-mode-panel="luunhat"${keepMode === "luunhat" ? "" : " hidden"}></div>
      </div>
    `;


    document
      .getElementById(
        "luanExpandAll"
      )
      ?.addEventListener(
        "click",
        () => {

          mount
            .querySelectorAll(
              "details.luan-cung-card"
            )
            .forEach(
              el => {
                el.open = true;
              }
            );

        }
      );


    document
      .getElementById(
        "luanCollapseAll"
      )
      ?.addEventListener(
        "click",
        () => {

          mount
            .querySelectorAll(
              "details.luan-cung-card"
            )
            .forEach(
              el => {
                el.open = false;
              }
            );

        }
      );


    function setLuanMode(
      mode
    ) {

      const allowed = {
        tongquan: true,
        cung: true,
        daivan: true,
        tieuhan: true,
        tieuvan: true,
        luunguyet: true,
        luunhat: true
      };


      const next =
        allowed[mode]
          ? mode
          : "cung";


      mount
        .querySelectorAll(
          ".luan-mode-tab"
        )
        .forEach(
          tab => {

            const on =
              tab.dataset.luanMode === next;


            tab.classList.toggle(
              "is-active",
              on
            );


            tab.setAttribute(
              "aria-selected",
              on
                ? "true"
                : "false"
            );

          }
        );


      mount
        .querySelectorAll(
          "[data-luan-mode-panel]"
        )
        .forEach(
          panel => {

            const on =
              panel.dataset.luanModePanel === next;


            panel.classList.toggle(
              "is-active",
              on
            );


            panel.hidden =
              !on;

          }
        );


      [
        "daivan",
        "tieuvan",
        "luunguyet",
        "tieuhan",
        "luunhat",
        "tongquan"
      ].forEach(
        m => {

          document.body.classList.toggle(
            `luan-mode-${m}`,
            next === m
          );

        }
      );


      if (
        next === "daivan"
      ) {

        window.LuanDaiVanEngine?.renderPanel?.();

      }


      if (
        next === "tieuvan"
      ) {

        window.LuanTieuVanEngine?.renderPanel?.();

      }


      if (
        next === "luunguyet"
      ) {

        window.LuanLuuNguyetEngine?.renderPanel?.();

      }


      if (
        next === "tieuhan"
      ) {

        window.LuanTieuHanEngine?.renderPanel?.();

      }


      if (
        next === "luunhat"
      ) {

        window.LuanLuuNhatEngine?.renderPanel?.();

      }


      if (
        next === "tongquan"
      ) {

        window.LuanTongQuanEngine?.renderPanel?.();

      }


      window.LuanPathNav?.refresh?.();

    }


    window.LuanMode = {
      setMode: setLuanMode
    };


    mount
      .querySelectorAll(
        ".luan-mode-tab"
      )
      .forEach(
        btn => {

          btn.addEventListener(
            "click",
            () =>
              setLuanMode(
                btn.dataset.luanMode
              )
          );

        }
      );


    bindTopicChips(
      mount
    );


    document.dispatchEvent(
      new CustomEvent(
        "tuvi:luan-shell-ready",
        {
          detail: {
            keepMode
          }
        }
      )
    );

  }


  function focusPalace(
    branch
  ) {

    const card =
      document.getElementById(
        `luan-cung-${branch}`
      );


    if (!card) {
      return;
    }


    card.open =
      true;


    /*
       Cho trang lá số cuộn được.
    */

    document.body.classList.add(
      "has-luan-scroll"
    );


    card.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });


    card.classList.add(
      "is-flash"
    );


    setTimeout(
      () =>
        card.classList.remove(
          "is-flash"
        ),
      1200
    );

  }


  function markClickableNames() {

    document
      .querySelectorAll(
        ".palace .palace-name"
      )
      .forEach(
        node => {

          node.classList.add(
            "is-luan-link"
          );


          node.title =
            "Xem luận giải cung này";

        }
      );

  }


  function bindPalaceClicks() {

    if (
      window.__luanCungClickBound
    ) {

      markClickableNames();

      return;

    }


    window.__luanCungClickBound =
      true;


    document.addEventListener(
      "click",
      event => {

        const nameNode =
          event.target.closest(
            ".palace .palace-name"
          );


        if (!nameNode) {
          return;
        }


        const palace =
          nameNode.closest(
            ".palace"
          );


        const branch =
          palace?.dataset?.branch;


        if (!branch) {
          return;
        }


        event.stopPropagation();


        renderAll();

        markClickableNames();

        focusPalace(
          branch
        );

      },
      true
    );


    markClickableNames();

  }


  function refresh() {

    if (
      !document.body.classList.contains(
        "is-chart"
      )
    ) {

      return;

    }


    renderAll();

    bindPalaceClicks();


    document.body.classList.add(
      "has-luan-scroll"
    );

  }


  document.addEventListener(
    "tuvi:birth-updated",
    () =>
      setTimeout(
        refresh,
        80
      )
  );


  document.addEventListener(
    "tuvi94:updated",
    () =>
      setTimeout(
        refresh,
        120
      )
  );


  document.addEventListener(
    "tuvi:chart-shown",
    () =>
      setTimeout(
        refresh,
        100
      )
  );


  window.LuanCungEngine = {
    refresh,
    focusPalace,
    renderAll,
    applyTopic,
    clearTopic,
    topics: TOPIC_DEFS
  };


  function initScrollTopBtn() {

    const btn =
      document.getElementById(
        "scrollTopBtn"
      );


    if (
      !btn
      ||
      btn.dataset.bound === "1"
    ) {

      return;

    }


    btn.dataset.bound =
      "1";


    const scrollYOf = () =>
      Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0
      );


    const sync = () => {

      const show =
        scrollYOf() > 180;


      btn.classList.toggle(
        "is-visible",
        show
      );


      btn.setAttribute(
        "aria-hidden",
        show
          ? "false"
          : "true"
      );


      btn.tabIndex =
        show
          ? 0
          : -1;

    };


    btn.addEventListener(
      "click",
      () => {

        const topTargets = [
          window,
          document.documentElement,
          document.body
        ];


        topTargets.forEach(
          target => {

            try {

              if (
                typeof target.scrollTo === "function"
              ) {

                target.scrollTo({
                  top: 0,
                  behavior: "smooth"
                });

              }

              else {

                target.scrollTop =
                  0;

              }

            }

            catch (_err) {

              /* ignore */

            }

          }
        );

      }
    );


    [
      window,
      document,
      document.body
    ].forEach(
      target => {

        target.addEventListener(
          "scroll",
          sync,
          {
            passive: true
          }
        );

      }
    );


    window.addEventListener(
      "resize",
      sync,
      {
        passive: true
      }
    );


    sync();

  }


  if (
    document.body.classList.contains(
      "is-chart"
    )
  ) {

    setTimeout(
      refresh,
      0
    );

  }


  if (
    document.readyState === "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      initScrollTopBtn
    );

  }

  else {

    initScrollTopBtn();

  }

})();
