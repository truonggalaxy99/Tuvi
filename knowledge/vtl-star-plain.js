/* =========================================================
   Lời sách nói thẳng — Vũ Tài Lục, Tử Vi Đẩu Số Toàn Thư
   Rút từ mục Hỏi/Đáp và đoạn "Nghĩa là" (bản PDF 170 trang).
   Chỉ diễn lại ý sách cho dễ đọc. Không thêm hóa giải.
========================================================= */
(() => {
  "use strict";

  window.VtlStarPlain = {
    source: "Vũ Tài Lục · Tử Vi Đẩu Số Toàn Thư",
    stars: {
      "Tử Vi":
        "Tử Vi thuộc Thổ, chủ quan tước. Có sao đi kèm (Tả Hữu, Xương Khúc, Tướng) thì mới dùng được; đứng một mình thì như vua bị vây, khó ra tay. Gặp Văn Xương dễ thi cử; gặp Văn Khúc dễ có tước. Nữ mệnh thêm sao tốt thì chồng sang; gặp Đào Hoa thì long đong. Gặp Kình Dương, Hỏa Tinh, Linh Tinh thì sách xếp vào chỗ chơi bời, du thủ.",
      "Thiên Cơ":
        "Thiên Cơ là sao trí tuệ, mưu và bạn bè. Gặp nhiều sao tốt thì làm việc có tính toán, văn chương dễ nổi. Muốn công danh rõ thì cần thêm Quyền hoặc sát. Hội Thiên Lương dễ chán đời, thích cửa đạo. Nữ mệnh mà hãm thì sách nói dâm bôn; có Thiên Đồng, Xương Khúc thì lại vinh. Miếu ở Tý, Ngọ.",
      "Thái Dương":
        "Thái Dương thuộc Hỏa, là sao quan lộc. Ở thân mệnh thì thông minh, khoan hậu, phúc thọ. Có thêm Thái Âm thì quý. Chiếu vào thân mệnh thì dễ đến cửa quan. Gặp Cự Môn ở chỗ hãm thì nghèo, nữ mệnh chồng không vẹn. Bị Kình, Đà, Hỏa, Linh vây thì đau mắt; hạn gặp nhóm này thì dễ bán sạch của.",
      "Vũ Khúc":
        "Vũ Khúc thuộc Kim, chủ tiền bạc, nhất là ở cung Tài. Tính quyết, cứng, dễ có lộc cũng dễ có họa. Có Lộc và Mã thì tiền nhiều. Hãm mà đi với Tham Lang thì khó chơi, tham, keo. Hội Phá Quân thì tiền vừa tới tay đã hết. Đồng cung Thất Sát, Hỏa Tinh thì vì tiền mà mang họa. Gặp Đà La thì cô khắc. Nữ mệnh có nhiều sao tốt thì là mệnh phụ; bị xung phá thì cô khắc.",
      "Thiên Đồng":
        "Thiên Đồng là phúc tinh, chủ hưởng thụ và chỗ được che. Gặp sao tốt thì hiền, được người nâng. Gặp sát thì phúc giảm, dễ chơi bời hoặc hao. Ở Phúc, Điền, Huynh thì sách coi là đem lại chỗ yên; hãm thì hưởng không bền.",
      "Liêm Trinh":
        "Liêm Trinh thuộc Mộc, chủ hình và khí tiết, cũng dễ thành tù tội nếu gặp sát. Miếu ở Dần, Thân; Tý, Ngọ bình; Thìn, Tuất, Sửu, Mùi hãm; Tỵ, Hợi, Dậu, Mão hãm nặng hơn. Ở Dần, Thân mà không gặp Tứ Sát thì còn phú quý. Gặp Cự Môn thì tham. Đồng cung Tham Lang ở Tỵ hoặc Hợi: có phát rồi cũng đổ, dễ ngồi tù.",
      "Thiên Phủ":
        "Thiên Phủ coi lộc và kho. Vào mệnh thì sách nói thế nào cũng có của, ruộng đất và tiền. Nữ mệnh thì khuê các; nam mệnh hưởng tài lộc. Sao này giáng phúc, đem điều lành. Cần hội Tướng, Lương, Đồng thì kho càng chắc; gặp sát phá thì của khó giữ trọn.",
      "Thái Âm":
        "Thái Âm chủ điền sản, mẹ và chỗ mát. Sáng (miếu, vượng) thì giàu điền, nữ mệnh hiền. Mờ hoặc hãm thì của hao, mẹ hoặc vợ dễ lạnh. Hội Thái Dương thì Nhật Nguyệt sáng, quý. Gặp sát thì điền phá, tình cảm dễ lệch.",
      "Tham Lang":
        "Tham Lang chủ dục và tài hoa, tiền vào theo kiểu ham. Ở tứ mộ (Thìn, Tuất, Sửu, Mùi) gặp Hỏa hoặc Linh thì phát to nhưng cũng phá to. Gặp Đào Hồng thì đào hoa nặng. Không có sao kìm thì ham chơi, khó giữ. Hội Phá Quân, Tử Vi thì sách cảnh giác chuyện tà dâm.",
      "Cự Môn":
        "Cự Môn thuộc Thủy, chủ miệng tiếng và thị phi. Miếu thì ăn nói được việc, có thể làm thầy, làm luật. Hãm thì cãi vã, kiện tụng, lời nói hại mình. Gặp Kình, Đà, Hỏa thì dễ tai tiếng, ám muội. Có Xương Khúc, Hóa Khoa thì cái miệng lại thành nghề.",
      "Thiên Tướng":
        "Thiên Tướng thuộc Thủy, hóa khí là ấn, coi quan lộc. Ở thân mệnh thì nhiều phúc, nhiều tiền, người đàng hoàng, nói năng có chừng. Làm quan dễ lên; buôn bán thì kho đầy. Hạn gặp Tướng thì sách nói vạn sự khá. Gặp Liêm, Kình thì ấn dễ thành hình.",
      "Thiên Lương":
        "Thiên Lương thuộc Thổ, là bóng che, chủ hoãn mà thọ, gắn với cha mẹ. Vào Điền, Huynh thì đem lành. Tính trọng, ít tai, văn chương dễ nổi, làm quan dễ hiển. Hội Cự Môn thì đời vất vả. Thấy Thiên Cơ chiếu thì thích đạo, muốn tu. Nữ mệnh đẹp thì hiền nếu không gặp sát.",
      "Thất Sát":
        "Thất Sát ở Dần, Thân, Tý, Ngọ mà mệnh thân đóng đó thì có uy, người nể. Thêm Khôi Việt, Xương Khúc thì quyền cao, tiền nhiều. Rơi hãm thì nguy như ôm hổ mà ngủ. Không sao nào chế thì sách nói dễ chết yểu hoặc chết thảm. Nữ mệnh Thất Sát thủ thì không tốt.",
      "Phá Quân":
        "Phá Quân một mình thì tính khó lường, trước phá sau mới lập. Đi với Tử Vi ở Thìn, Tuất thì sách nói vua tôi bất nghĩa, con bất hiếu. Ở tứ mộ có sao tốt thì vẫn phú quý nhưng lòng không yên. Hội Vũ Khúc thì hao của. Gặp Hỏa Linh thì phá mạnh, cũng có lúc phát mạnh.",
      "Văn Xương":
        "Văn Xương chủ khoa bảng. Vượng ở Thìn, Tỵ; bất lợi ở Mão, Dậu. Mạng Hỏa ít hợp. Người thanh, việc gì trước khó sau dễ, trung vận và hậu vận mới có tiếng. Gặp Nhật hoặc Nguyệt thì thi dễ đỗ. Bị sát vây thì văn thành miệng hại.",
      "Văn Khúc":
        "Văn Khúc cùng Xương là cát tinh, thân mệnh khá, nhưng tính đào hoa, đường làm quan dễ trơn. Kỵ nhất rơi vào vòng Dương, Đà, Hỏa mà lại hãm: sách ví như cây tốt không ra trái, dễ ba hoa hoặc nói lệch. Nữ mệnh gặp Khúc thì thông minh, tài hoa, đồng thời đào hoa nặng. Bị Không Vong xung thì làm quan dễ mất chức.",
      "Tả Phụ":
        "Tả Phụ thuộc Thổ, là sao phò. Phải có chính tinh để phò thì mới có tước; không có vua thì vô dụng. Đứng cạnh Tử Vi thì lộc lớn. Vào cung thê thiếp thì sách nói dễ có hai vợ. Đi với Liêm Trinh thì dễ tù tội, hình phạt.",
      "Hữu Bật":
        "Hữu Bật thuộc Thủy, vai thượng tướng phò Tử Vi. Đứng bên Nhật Nguyệt cũng tốt, văn nhân dễ có tên trên bảng. Không có chính tinh để phò thì vô dụng. Gặp Liêm, Thiên Hình thì dễ thành việc xấu, sách nói đến mức đạo tặc.",
      "Kình Dương":
        "Kình Dương là sát. Thủ thân mệnh thì nóng, dễ hình thương, đầu mặt miệng hay có vết. Đi với chính tinh hãm thì phá cách. Có sao tốt chế thì cái ngang ấy thành sức làm việc, không chế thì thành tai.",
      "Đà La":
        "Đà La là trợ tinh của Bắc Đẩu nhưng thủ thân mệnh thì lòng hay lo, thuở nhỏ nhiều tai, đầu miệng mặt dễ có tật thì sách lại nói mới thọ. Kéo lùi mọi sao đi cùng: việc chậm, hao, cô khắc.",
      "Hỏa Tinh":
        "Hỏa Tinh là sát bạo. Gặp Tham Lang ở tứ mộ thì phát nhanh và cũng phá nhanh. Vây chính tinh hãm thì cháy việc, cháy của. Có chính tinh miếu chịu được lửa thì thành quyền, không chịu được thì thành họa.",
      "Linh Tinh":
        "Linh Tinh cùng loại với Hỏa, lửa âm. Hội Tham, Phá thì bộc phát. Vào hạn hoặc vào chính tinh hãm thì bất ngờ, tiếng dữ. Không có sao cứu thì không nên xem là may.",
      "Địa Không":
        "Địa Không thủ thân mệnh thì sách nói hao, không giữ được của, việc thành rồi lại hụt. Gặp sát khác thì càng trống. Có chính tinh miếu thì cái không ấy thành đổi nghề, đổi chỗ, không phải là giàu bền.",
      "Địa Kiếp":
        "Địa Kiếp đi với Không. Thủ thân mệnh thì đột ngột, dễ mất, dễ bị cướp phần mình đang có. Hội Hỏa Linh, Kình Đà thì họa nặng. Không lấy một sao này để kết giàu hay nghèo; phải xem nó đang phá sao nào."
    }
  };

  const PALACE_NAMES = [
    ["PHỤ MẪU", "Phụ Mẫu"],
    ["PHÚC ĐỨC", "Phúc Đức"],
    ["ĐIỀN TRẠCH", "Điền Trạch"],
    ["QUAN LỘC", "Quan Lộc"],
    ["NÔ BỘC", "Nô Bộc"],
    ["THIÊN DI", "Thiên Di"],
    ["TẬT ÁCH", "Tật Ách"],
    ["TÀI BẠCH", "Tài Bạch"],
    ["TỬ TỨC", "Tử Tức"],
    ["PHU THÊ", "Phu Thê"],
    ["HUYNH ĐỆ", "Huynh Đệ"],
    ["MỆNH", "Mệnh"]
  ];

  const LAYER_LEAD = {
    dv: "Trong 10 năm đại vận này",
    tv: "Trong năm lưu niên này",
    ng: "Trong tháng âm này",
    th: "Ở tiểu hạn năm nay",
    nj: "Trong ngày âm này"
  };

  function speak(raw) {
    if (!raw || typeof raw !== "string") return raw || "";
    let s = raw
      .replace(/đòa/g, "địa")
      .replace(/mieáu/g, "miếu")
      .replace(/qúi/g, "quý")
      .replace(/ổ hãm/g, "ở hãm")
      .replace(/\brôi vào\b/g, "rơi vào")
      .replace(/\brôi\b/g, "rơi");

    PALACE_NAMES.forEach(([from, to]) => {
      s = s.replace(new RegExp(from, "g"), to);
    });

    const swaps = [
      [/vô chính diệu/gi, "không có sao chính"],
      [/chính tinh thủ/gi, "sao chính ở"],
      [/thủ cung/gi, "đóng ở cung"],
      [/hãm địa/gi, "đang yếu"],
      [/ở hãm địa/gi, "đang yếu"],
      [/miếu vượng/gi, "đang mạnh"],
      [/nhập miếu/gi, "đang mạnh"],
      [/miếu\/vượng/gi, "đang mạnh"],
      [/hãm\/bình/gi, "đang yếu hoặc trung bình"],
      [/đắc địa/gi, "ở chỗ khá"],
      [/bình hòa/gi, "trung bình"],
      [/tam phương tứ chính/gi, "các cung liên đới"],
      [/tam hợp\/đối cung|tam hợp/gi, "các cung liên đới"],
      [/đối cung/gi, "cung đối diện"],
      [/Tứ Sát/gi, "Kình, Đà, Hỏa, Linh"],
      [/Tuần Trung Không Vong/gi, "Tuần"],
      [/Triệt Lộ Không Vong/gi, "Triệt"],
      [/đơn thủ|đôn thủ/gi, "đứng một mình"],
      [/hình khắc/gi, "dễ xung khắc"],
      [/khắc thê/gi, "dễ khắc vợ"],
      [/khắc phu/gi, "dễ khắc chồng"],
      [/ly dò|ly dị/gi, "dễ ly tán"],
      [/bôn ba|bôn tẩu/gi, "phải chạy vất vả"],
      [/lao tâm khổ tứ/gi, "lo nhiều"],
      [/hiển đạt/gi, "thành đạt"],
      [/thanh bần/gi, "nghèo"],
      [/mặt khó lộ trước trên [^.;]+/gi, "phần khó thường hiện trước"],
      [/mặt khó lộ trước|phần khó hiện ra trước/gi, "phần khó thường hiện trước"],
      [/;\s*cần cát cứu mới nói gỡ[^.]*/gi, ""],
      [/không kết phúc từ tên sao suông\.?/gi, ""],
      [/không chỉ nhìn tên sao rồi kết luận tốt\.?/gi, ""],
      [/sao tốt cứu và được hóa giải phần nào mới được nói là gỡ được,?/gi, ""],
      [/;\s*vẫn phải xem Tuần\/Triệt và sát[^.]*/gi, ""],
      [/không nói giảm|không tô hồng|không nói nhẹ/gi, ""],
      [/giữ đúng mức sách[,.]?/gi, ""],
      [/Viết lại theo ý sách\.?/gi, ""],
      [/cát cứu/gi, "có sao tốt kéo lại"],
      [/thêm sát thì hung/gi, "thêm sao xấu thì nặng hơn"],
      [/hóa cát chưa toàn/gi, "chỗ tốt chưa trọn"],
      [/^[A-ZÀ-ỸĂÂÊÔƠƯĐ ]{3,40}:\s*/u, ""],
      [/ — /g, ". "],
      [/ – /g, ", "]
    ];
    swaps.forEach(([re, to]) => {
      s = s.replace(re, to);
    });
    s = s
      .replace(/\bhãm\b/gi, "đang yếu")
      .replace(/đang\s+đang\s+/gi, "đang ")
      .replace(/bị\s+bị\s+/gi, "bị ")
      .replace(/\s{2,}/g, " ")
      .replace(/\s+([,.])/g, "$1")
      .replace(/,\./g, ".")
      .replace(/\.\s*\./g, ".")
      .replace(/^[.\s,;:]+/, "")
      .trim();
    if (s) {
      s = s.replace(
        /(^|[.!?…]\s+)([a-zăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ])/giu,
        (_m, lead, ch) => lead + ch.toUpperCase()
      );
    }
    if (s && !/[.!?…]$/.test(s)) s += ".";
    return s;
  }

  function forLayer(raw, layer) {
    let s = speak(raw).replace(/^Luận đại vận:\s*/i, "");
    s = s.replace(
      /^Xem sao thủ ngay cung gốc mười năm trước[^.]*\.?\s*/i,
      ""
    );
    if (!s) {
      s = "Đọc sao chính đang đóng ở cung gốc của lớp này, rồi đối chiếu các cung liên đới.";
    }
    const lead = LAYER_LEAD[layer];
    if (!lead) return s;
    if (s.startsWith(lead)) return s;
    return `${lead}: ${s}`;
  }

  window.TuviPlain = { speak, forLayer };
})();
