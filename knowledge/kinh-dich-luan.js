/* =========================================================
   Luận Kinh Dịch — 64 quẻ × 6 hào
   Đối chiếu Chu Dịch (Trình–Chu / Ngô Tất Tố) + hệ Kinh Phòng trên bảng hào.
   Diễn giải ngắn cho UI (không trích nguyên văn dài).
========================================================= */
(function () {
  "use strict";

  function H(tomTat, tongQuan, hao) {
    return { tomTat, tongQuan, hao };
  }

  const HEX = {
    1: H(
      "Thuần Càn — Đầu cả, hanh thông, lợi tốt, chính bền",
      "Theo lời Thoán (Chu Dịch): Đầu cả, hanh thông, lợi tốt, chính bền. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Rồng lặn chớ dùng",
      "Hào Hai (Dương) — Rồng hiện ở ruộng, lợi về sự thấy",
      "Hào Ba (Dương) — Đấng quân tử trọn ngày càn càn, tối dương rùng rợn. Nguy! Không lỗi",
      "Hào Tư (Dương) — Hoặc nhảy ở vực, không lỗi",
      "Hào Năm (Dương) — Rồng bay ở trời, lợi về sự thấy người lớn",
      "Thượng (Dương) — Rồng quá cực có ăn năn"
      ]
    ),
    2: H(
      "Thuần Khôn — Đầu cả, hanh thông, lợi về nết trinh của ngựa cái. Quân tử có sự đi. Trước mê, sau được. Chủ về lợi. Phí…",
      "Theo lời Thoán (Chu Dịch): Đầu cả, hanh thông, lợi về nết trinh của ngựa cái. Quân tử có sự đi. Trước mê, sau được. Chủ về lợi. Phía Tây Nam được bạn, phía Đông Bắc mất bạn. Yên phận giữ nết trinh. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Xéo sương, váng rắn tới",
      "Hào Hai (Âm) — Thẳng, vuông, lớn, không phải tập, không gì không lợi",
      "Hào Ba (Âm) — Ngậm văn vẻ, có thể chính; hoặc theo đuổi việc nhà vua, không cậy công? Thì được tốt lành về sau",
      "Hào Tư (Âm) — Thắt túi, không lỗi, không khen",
      "Hào Năm (Âm) — Quần vàng, cả tốt",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    3: H(
      "Thủy Lôi Truân — Truân đầu cả, hanh thông, lợi tốt, chính bền, chớ dùng có thửa đi, lợi về dựng tước hầu",
      "Theo lời Thoán (Chu Dịch): Truân đầu cả, hanh thông, lợi tốt, chính bền, chớ dùng có thửa đi, lợi về dựng tước hầu. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Quanh co, lợi về ở chính bền, lợi về dựng tước hầu",
      "Hào Hai (Âm) — Dường quanh co vậy, đường cưỡi ngựa rẽ ra vậy. Chẳng phải giặc: dâu gia. Con gái trinh tiết không đặt tên chữ, mười năm mới đặt tên chữ",
      "Hào Ba (Âm) — Theo hươu không có ngu nhân, chỉ vào trong rừng. Đấng quân tử biết cơ, không bằng bỏ đi thì hối tiếc",
      "Hào Tư (Âm) — Cưỡi ngựa dường rẽ ra vậy, tìm dâu gia, đi thì tốt, không gì không lợi",
      "Hào Năm — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Thượng (Âm) — Cưỡi ngựa dường rẽ ra vậy; khóc ra máu đầm đìa vậy"
      ]
    ),
    4: H(
      "Sơn Thủy Mông — Quẻ Mông hanh, chẳng phải ta tìm trẻ thơ, trẻ thơ tìm ta. Mới bói bảo: hai, ba lần nhàm, không bảo. L…",
      "Theo lời Thoán (Chu Dịch): Quẻ Mông hanh, chẳng phải ta tìm trẻ thơ, trẻ thơ tìm ta. Mới bói bảo: hai, ba lần nhàm, không bảo. Lợi về sự chính. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ — Mới bói, bảo, vì cứng giữa vậy; hai ba lần, nhàm, nhàm thì không bảo, vì làm nhàm trẻ thơ vậy",
      "Hào Hai (Dương) — Bao dung trẻ thơ, tốt! Nộp vợ, tốt! Con trị nhà!",
      "Hào Ba (Âm) — Chớ dùng lấy gái, thấy chồng vàng không có mình, không thửa lợi",
      "Hào Tư (Âm) — Khốn về tăm tối, hối tiếc",
      "Hào Năm (Âm) — Trẻ thơ, tốt!",
      "Thượng (Dương) — Đánh kẻ tối tăm, không lợi cho sự làm giặc, lợi cho sự chống giặc"
      ]
    ),
    5: H(
      "Thủy Thiên Nhu — Quẻ Nhu, có đức tin, sáng láng, hanh thông, chính bền, tốt! Lợi sang sông lớn",
      "Theo lời Thoán (Chu Dịch): Quẻ Nhu, có đức tin, sáng láng, hanh thông, chính bền, tốt! Lợi sang sông lớn. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Đợi ở đồng, lợi về dùng lẽ hằng. Không có lỗi",
      "Hào Hai (Dương) — Đợi ở bãi cát, hơi có điều tiếng, sau chót tốt",
      "Hào Ba (Dương) — Đợi ở bùn, dắt giặc đến",
      "Hào Tư (Âm) — Đợi chưng máu, ra tự hang",
      "Hào Năm (Dương) — Đợi chưng rượu cơm, chính tốt!",
      "Thượng (Âm) — Vào chung hang, có ba người khách không mời mà đến, kính trọng họ, sau chót tốt"
      ]
    ),
    6: H(
      "Thiên Thủy Tụng — Kiện, có thật, bị lấp, phải sợ, vừa phải, tốt; theo đuổi đến chót, xấu; lợi về sự thấy người lớn, k…",
      "Theo lời Thoán (Chu Dịch): Kiện, có thật, bị lấp, phải sợ, vừa phải, tốt; theo đuổi đến chót, xấu; lợi về sự thấy người lớn, không lợi về sự sang sông lớn. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Chẳng lâu dài về việc của mình, hơi có điều tiếng, sau tốt",
      "Hào Hai (Dương) — Không được kiện, về mà trốn người làng mình ba trăm hộ, không có tội lỗi",
      "Hào Ba (Âm) — Ăn về đức cũ, chính bền, lo sợ sau tốt, hoặc theo việc vua, không thành",
      "Hào Tư (Dương) — Không thể kiện, lại theo mệnh đổi ra yên bề chính bền, tốt!",
      "Hào Năm (Dương) — Kiện cả tốt",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    7: H(
      "Địa Thủy Sư — Quân chính, bậc trượng nhân tốt, không lỗi",
      "Theo lời Thoán (Chu Dịch): Quân chính, bậc trượng nhân tốt, không lỗi. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Quân ra bằng luật, không khéo thì hung'",
      "Hào Hai — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Hào Ba (Âm) — Quân hoặc khiêng thây, hung",
      "Hào Tư (Âm) — Quân lùi đóng, không lỗi",
      "Hào Năm (Âm) — Hào Sáu Năm. Ruộng có chim, lợi cho sự có lời để nói. Con cả đem quân, con em khiêng thây, chinh cũng hung",
      "Thượng (Âm) — Đấng đại quân có mệnh, mở nước vâng nhà, kẻ tiểu nhân chớ dùng"
      ]
    ),
    8: H(
      "Thủy Địa Tỷ — Liền nhau tốt, truy nguyên việc bói, đầu cả, lâu dài, chính bền, không lỗi! Chẳng yên mới lại, sau trễ …",
      "Theo lời Thoán (Chu Dịch): Liền nhau tốt, truy nguyên việc bói, đầu cả, lâu dài, chính bền, không lỗi! Chẳng yên mới lại, sau trễ trượng phu, hung!. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Có tin, liền lại đó, không có lỗi. Có tin đầy chậu, trọn lại có sự tốt khác",
      "Hào Hai (Âm) — Liền lại tự bên trong, chính và tốt",
      "Hào Ba (Âm) — Liền với người không đáng liền",
      "Hào Tư (Âm) — Kẻ ngoài liền lại với chính tốt!",
      "Hào Năm (Dương) — Rõ rệt liền lại, nhà vua dùng đuổi ba mặt, mất con chim ở phía trước, người làng không bảo, tốt",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    9: H(
      "Phong Thiên Tiểu Súc — Chứa nhỏ hanh thông, mây dầy không mưa, tự cõi tây ta. i",
      "Theo lời Thoán (Chu Dịch): Chứa nhỏ hanh thông, mây dầy không mưa, tự cõi tây ta. i. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Trở lại từ đường, còn lỗi gì? Tốt!",
      "Hào Hai (Dương) — Giật trở lại, tốt",
      "Hào Ba (Dương) — Xe trụt bánh, chồng vợ trở mắt",
      "Hào Tư (Âm) — Có tin, máu đi, sợ ra, không lỗi",
      "Hào Năm (Dương) — Có tin, dường co quẹơ vậy, giàu vì láng giêng",
      "Thượng (Dương) — Đã mưa, đã ở, chuộng đức chở, đàn bà chính bền, nguy! Mặt trăng hầu đến tuần vọng, đấng quân tử đi thì hung. ọ"
      ]
    ),
    10: H(
      "Thiên Trạch Lý — Xéo đuôi cọp, không cắn người, hanh!",
      "Theo lời Thoán (Chu Dịch): Xéo đuôi cọp, không cắn người, hanh!. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Xéo theo sự vốn có, đi, không lỗi",
      "Hào Hai (Dương) — Xéo đường bằng phẳng, người uẩn chính bền thì tốt",
      "Hào Ba — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Hào Tư (Dương) — Xéo đuôi cọp, nơm nớp, sau chót tốt",
      "Hào Năm (Dương) — Quyết xéo, chính bền nguy!",
      "Thượng (Dương) — Coi sự xéo, xét điềm lành thửa quanh cả tốt. Ẵ"
      ]
    ),
    11: H(
      "Địa Thiên Thái — Quẻ Thái, nhỏ đi, lớn lại, lành tốt hanh thông",
      "Theo lời Thoán (Chu Dịch): Quẻ Thái, nhỏ đi, lớn lại, lành tốt hanh thông. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Nhổ cụm cỏ tranh, lấy vầng nó, đi tốt",
      "Hào Hai (Dương) — Bao dung sự hoang rậm, dùng để tay không lội sông, không sót việc xa; bè cánh mất, được sánh ở hàng giữa. Ñ",
      "Hào Ba (Dương) — Không chỗ bằng phẳng nào không lồi lõm, không sự đi nào không trở lại. Khó nhọc, chính bền, chớ lo thừa sự tín, chưng việc ăn hưởng có phúc",
      "Hào Tư (Âm) — Phơi phới, chẳng giàu lấy thửa láng giềng, chẳng răn lấy tin",
      "Hào Năm (Âm) — Vua Đế Ất gả em gái, để có phúc cả tốt",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    12: H(
      "Thiên Địa Bĩ — Bỉ đấy (?) chẳng phải người. Chẳng lợi cho sự chính bền của đấng quân tử, lớn đi nhỏ lại",
      "Theo lời Thoán (Chu Dịch): Bỉ đấy (?) chẳng phải người. Chẳng lợi cho sự chính bền của đấng quân tử, lớn đi nhỏ lại. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Nhổ cụm cỏ tranh, lấy vầng nó, chính bền tốt lành hanh thông",
      "Hào Hai (Âm) — Bọc chứa sự vâng thuận, kẻ tiểu nhân tốt, đấng đại nhân bĩ, thì hanh thông",
      "Hào Ba (Âm) — Bọc chứa sự hổ thẹn",
      "Hào Tư (Dương) — Có mệnh không lỗi, bè loại dính phúc. Ñ",
      "Hào Năm (Dương) — Nghĩ bĩ, đấng đại nhân tốb; Này mất! Này mất! Buộc cây dâu rậm",
      "Thượng (Dương) — Nghiêng bĩ, trước bĩ sau mừng"
      ]
    ),
    13: H(
      "Thiên Hỏa Đồng Nhân — Cùng người ở đồng, hanh thông, lợi về sự sang sông lớn, lợi cho sự chính bền của đấng quân tử",
      "Theo lời Thoán (Chu Dịch): Cùng người ở đồng, hanh thông, lợi về sự sang sông lớn, lợi cho sự chính bền của đấng quân tử. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Cùng người ở cửa, không lỗi",
      "Hào Hai (Âm) — Cùng người ở họ, đáng tiếc",
      "Hào Ba (Dương) — Phục quân ở rừng, lên thửa gò cao, ba năm không dấy lên. Ñ S",
      "Hào Tư (Dương) — Cưỡi thừa tường, không đánh được, tốt",
      "Hào Năm (Dương) — Cùng với người, trước kêu gào mà sau cười, quân lớn được, gặp nhau",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    14: H(
      "Hỏa Thiên Đại Hữu — Quẻ Đại hữu cả lớn hanh thông",
      "Theo lời Thoán (Chu Dịch): Quẻ Đại hữu cả lớn hanh thông. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Không dính tới sự hại, chẳng phải lỗi Khó nhọc thì không lỗi. - _",
      "Hào Hai (Dương) — Xe lớn để chở, có thừa đi, không lỗi",
      "Hào Ba (Dương) — Hào Chín Ba. Tước Công dùng hưởng của đấng thiên tử, kẻ tiểu nhân không thể được",
      "Hào Tư (Dương) — Chăng phải sự thịnh của mình; không lỗi",
      "Hào Năm (Âm) — Thửa tin dường giao nhau vậy, dường oai nghiêm vậy, tốt. Ñ",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    15: H(
      "Địa Sơn Khiêm — Quẻ Khiêm hanh thông, đấng quân tử có sau chót",
      "Theo lời Thoán (Chu Dịch): Quẻ Khiêm hanh thông, đấng quân tử có sau chót. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Đấng quân tử nhún nhún, dùng sang sông lớn, tốt",
      "Hào Hai (Âm) — Kiêu sự nhún, chính bền, tốt",
      "Hào Ba (Dương) — Đấng quân tử nhọc mà nhún, sau chót, tốt. : S",
      "Hào Tư (Âm) — Không gì không lợi, vung vẩy sự nhún",
      "Hào Năm (Âm) — Không giàu, sai khiến được láng giêng, lợi dụng lấn đánh, không gì không lợi",
      "Thượng (Âm) — Kêu sự nhún, lợi dụng trẩy quân đánh làng nước"
      ]
    ),
    16: H(
      "Lôi Địa Dự — Quẻ Dự, lợi cho sự dựng nước hầu, trẩy quân",
      "Theo lời Thoán (Chu Dịch): Quẻ Dự, lợi cho sự dựng nước hầu, trẩy quân. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — kêu sự vui, hung!",
      "Hào Hai (Âm) — tiết tháo như đá, không trọn ngày, chính bền thì tốt",
      "Hào Ba (Âm) — Nhìn sự vui, ăn năn chậm, có ăn năn",
      "Hào Tư (Dương) — Bởi đó là vui, cả có được, chớ nghi ngờ, bè bạn tụ họp",
      "Hào Năm (Âm) — Chính bền có tật, thường không chết",
      "Thượng (Âm) — Minh dự thành, hữu thâu, vô Cửu"
      ]
    ),
    17: H(
      "Trạch Lôi Tùy — Quẻ Tùy cả, lợi, trinh, không lỗi",
      "Theo lời Thoán (Chu Dịch): Quẻ Tùy cả, lợi, trinh, không lỗi. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Quan có thay đổi, chính thì tốt, ra cửa kết bạn thì có công. Ñ S",
      "Hào Hai (Dương) — Cả hanh trinh, không lỗi, mà thiên hạ tùy thì",
      "Hào Ba (Âm) — Quấn quít đấng trượng phu, mất kẻ tiểu tử, theo mà có tìm, lợi về ở trinh",
      "Hào Tư (Dương) — Theo có được, chính mà hung; có tin, ở đạo, dùng sáng, lỗi gì?",
      "Hào Năm (Dương) — Tin về kẻ lành, tốt",
      "Thượng (Âm) — Cầm buộc đó, bèn theo ràng đó, vua dùng hưởng ở non Tây"
      ]
    ),
    18: H(
      "Sơn Phong Cổ — Quẻ Cổ cả, hanh, lợi về sang sông lớn. Trước giáp ba ngày, sau giáp ba ngày. Ñ Ñ",
      "Theo lời Thoán (Chu Dịch): Quẻ Cổ cả, hanh, lợi về sang sông lớn. Trước giáp ba ngày, sau giáp ba ngày. Ñ Ñ. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Cán đáng cuộc cổ của cha, có con, cho không lỗi, nguy ! Sau chót tốt",
      "Hào Hai — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Hào Ba (Dương) — Cán đáng sự cổ của cha, hơi có ăn năn, không có lỗi lớn",
      "Hào Tư (Âm) — Rộng rãi với sự cổ của cha, đi thấy tiếc",
      "Hào Năm (Âm) — Cán đáng sự cổ của cha, dùng nhen",
      "Thượng (Dương) — Chẳng thờ tước vương tước hầu, cao nâng thửa việc. Ñ"
      ]
    ),
    19: H(
      "Địa Trạch Lâm — Quẻ Lâm, cả, hanh, lợi, trinh, đến chưng tám tháng, có hung",
      "Theo lời Thoán (Chu Dịch): Quẻ Lâm, cả, hanh, lợi, trinh, đến chưng tám tháng, có hung. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Đều tới, chính tốt",
      "Hào Hai (Dương) — Đều tới, tốt, không gì không lợi",
      "Hào Ba (Âm) — Ngọt tới, không thửa lợi, đã lo đó, không lỗi",
      "Hào Tư (Âm) — Rất tới, không lỗi",
      "Hào Năm (Âm) — Khôn tới, sự nên của vua cả, tốt!",
      "Thượng (Âm) — Dầy tới, tốt, không lỗi"
      ]
    ),
    20: H(
      "Phong Địa Quan — Quẻ quan, rửa mà không cứng, có tin, dường cung kính vậy. Ñ Ñ",
      "Theo lời Thoán (Chu Dịch): Quẻ quan, rửa mà không cứng, có tin, dường cung kính vậy. Ñ Ñ. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Trẻ xem, kẻ tiểu nhân không lỗi, đấng quân tử đáng tiếc",
      "Hào Hai (Âm) — Nhòm xem, lợi về sự trinh của con gái",
      "Hào Ba (Âm) — Xem ta sinh tiến lui",
      "Hào Tư (Âm) — Xem sự sáng láng của nước, lợi dụng làm khách chưng vua. Ñ",
      "Hào Năm (Dương) — Xem ta sinh, quân tử, không lỗi",
      "Thượng (Dương) — Xem thửa sinh, quân tử không lỗi"
      ]
    ),
    21: H(
      "Hỏa Lôi Phệ Hạp — Quẻ Phệ hạp hanh, lợi dùng việc ngục",
      "Theo lời Thoán (Chu Dịch): Quẻ Phệ hạp hanh, lợi dùng việc ngục. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Xéo xiềng, đứt ngón chân, không lỗi",
      "Hào Hai — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Hào Ba (Âm) — Cắn mắm khô, gặp độc, hơi tiếc, không lỗi",
      "Hào Tư (Dương) — Cắn chạo khô, được tên vàng, lợi về khó nhọc, chính bền tốt. x",
      "Hào Năm (Âm) — Cắn thịt khô, được vàng vàng, chính bền, lo sợ, không lỗi",
      "Thượng (Dương) — Đội xiềng, đứt tai, hung!"
      ]
    ),
    22: H(
      "Sơn Hỏa Bí — Quẻ Bí hanh, hơi lợi có thửa đi",
      "Theo lời Thoán (Chu Dịch): Quẻ Bí hanh, hơi lợi có thửa đi. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Trang sức thửa ngón chân, bỏ xe mà đi không",
      "Hào Hai (Âm) — Trang sức cái râu của mình",
      "Hào Ba (Dương) — Rõ ràng vậy, bóng mượt vậy; mãi mãi chính bền tốc",
      "Hào Tư (Âm) — Rỡ ràng vậy, phơ phơ vậy, ngựa trắng có cánh vậy. Chẳng phải giặc, dâu gia",
      "Hào Năm (Âm) — Trang sức ở gò vườn, bó lụa mỏng hẹp, đáng tiếc, sau chót tốt. _",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    23: H(
      "Sơn Địa Bác — Quẻ bác không lợi có thửa đi",
      "Theo lời Thoán (Chu Dịch): Quẻ bác không lợi có thửa đi. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Đẽo giường bằng' chân, không trinh, hung. Ñ",
      "Hào Hai (Âm) — Đẽo giường bằng bễ, chẳng trinh, hung!",
      "Hào Ba (Âm) — Đẽo đó, không lỗi",
      "Hào Tư (Âm) — Đẽo giường bằng da, hung!",
      "Hào Năm (Âm) — Xâu cá; lấy cung nhân được yên, không gì không lợi",
      "Thượng (Dương) — Trái lớn không ăn, đấng quân tử được xe, kẻ tiểu nhân đẽo nhà"
      ]
    ),
    24: H(
      "Địa Lôi Phục — Quẻ Phục hanh, ra vào không tật, bạn đến không lỗi",
      "Theo lời Thoán (Chu Dịch): Quẻ Phục hanh, ra vào không tật, bạn đến không lỗi. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Chẳng xa trở lại, không đến ăn năn, cả tốt",
      "Hào Hai (Âm) — Đẹp sự trở lại, tốt!",
      "Hào Ba (Âm) — Luôn luôn trở lại, nguy! Không lỗi",
      "Hào Tư (Âm) — Đi giữa một mình trở lại",
      "Hào Năm (Âm) — Dốc lòng về sự trở lại, không phải ăn năn. Ẵ",
      "Thượng (Âm) — Lú lấp sự trở lại, hung! Có vạ tội, dùng để trẩy quân, sau chót có thua lớn; tới cả vua nước đó, đến chừng mười năm, không thể đi"
      ]
    ),
    25: H(
      "Thiên Lôi Vô Vọng — Quẻ Vô Vọng cả hanh, lợi về sự chính bền; thửa chăẳng chính có tội, không lợi có thửa đi",
      "Theo lời Thoán (Chu Dịch): Quẻ Vô Vọng cả hanh, lợi về sự chính bền; thửa chăẳng chính có tội, không lợi có thửa đi. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Không càn, đi tốt",
      "Hào Hai (Âm) — Chẳng cấy, gặt; chẳng ngả, ngấu thì lợi có thửa đi",
      "Hào Ba (Âm) — Cái hại của sự không càn, hoặc buộc con trâu, kẻ đi đường mà được, người ấp bị hại",
      "Hào Tư (Dương) — Khả trinh, không lỗi",
      "Hào Năm (Dương) — Cái tật không càn, đừng thưốc, có mừng. ¡",
      "Thượng (Dương) — Không càn mà đi, có tội, không thửa lợi"
      ]
    ),
    26: H(
      "Sơn Thiên Đại Súc — Quẻ Đại Súc lợi về sự chính, chẳng ăn ở nhà, tốt lợi sang sông lớn. : S",
      "Theo lời Thoán (Chu Dịch): Quẻ Đại Súc lợi về sự chính, chẳng ăn ở nhà, tốt lợi sang sông lớn. : S. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Có nguy, lợi thôi",
      "Hào Hai (Dương) — Xe trút bánh",
      "Hào Ba (Dương) — Ngựa hayxruổi, ngày quen xe, vệ, lại có thửa đi. i",
      "Hào Tư (Âm) — Cái cùm trâu non, cả tốt",
      "Hào Năm (Âm) — Nanh con lợn thiến, tốt",
      "Thượng (Dương) — Sao đường trời hanh"
      ]
    ),
    27: H(
      "Sơn Lôi Di — Quẻ Di chính tốt, xem sự nuôi, tự tìm cái thật của miệng. Ẵ ĩ",
      "Theo lời Thoán (Chu Dịch): Quẻ Di chính tốt, xem sự nuôi, tự tìm cái thật của miệng. Ẵ ĩ. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Bỏ con rùa thiêng của mày, xem ta trễ mép, hung! Ñ S",
      "Hào Hai (Âm) — Đảo nuôi, trái thường ở gò, đi thì hung. Ñ s",
      "Hào Ba (Âm) — Trái nuôi, chính hung, mười năm chớ dùng, không thứa lợi. Ñ",
      "Hào Tư (Âm) — Đảo nuôi, tốt, hổ trông hau háu, lòng muốn của nó liền liền, không lỗi",
      "Hào Năm (Âm) — Trái thường, ở chính tốt, chăng khá sang sông lớn",
      "Thượng (Dương) — Bởi nuôi, nguy, tốt, lợi sang sông lớn"
      ]
    ),
    28: H(
      "Trạch Phong Đại Quá — Quẻ Đại quá, cột ỏe, lợi có thửa đi, hanh",
      "Theo lời Thoán (Chu Dịch): Quẻ Đại quá, cột ỏe, lợi có thửa đi, hanh. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Trải dùng cỏ tranh trắng, không lỗi",
      "Hào Hai (Dương) — Oây Dương khô mọc rễ, chồng già được vợ con gái, không gì không lợi",
      "Hào Ba (Dương) — Cột ỏe, hung!",
      "Hào Tư — cột cao, tốt; có khí khác, đáng tiếc",
      "Hào Năm (Dương) — Cây dương khô mọc hoa, vợ già được chồng con trai, không lỗi không khen",
      "Thượng (Âm) — Quá lội ngập đỉnh đầu, hung, không lỗi"
      ]
    ),
    29: H(
      "Thuần Khảm — Quẻ Khảm kép, có tin, buï? lòng, hanh, đi có chuộng. ĩ Ñ",
      "Theo lời Thoán (Chu Dịch): Quẻ Khảm kép, có tin, buï? lòng, hanh, đi có chuộng. ĩ Ñ. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Chỗ hiểm kép, vào cái hố trong chỗ hiểm, hung! \\",
      "Hào Hai (Dương) — Chỗ trũng có sự hiểm, tìm hơi được",
      "Hào Ba (Âm) — Lại đi hiểm hiểm, hiểm vào gối, vào cái hố của hiểm, chớ dùng",
      "Hào Tư (Âm) — Chén rượu, rá' xôi, thêm dùng hồ sành, nộp ước tự cửa sổ tròn, sau chót không lỗi",
      "Hào Năm (Dương) — Chỗ trúng chẳng đầy, đến đã phẳng, không lỗi. \\",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    30: H(
      "Thuần Ly — Quẻ Ly lợi về sự chính, hánh, nuôi trâu cái, tốt",
      "Theo lời Thoán (Chu Dịch): Quẻ Ly lợi về sự chính, hánh, nuôi trâu cái, tốt. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Xéo bừa vậy, kính đó không lỗi",
      "Hào Hai (Âm) — Vàng sáng, cả tốt",
      "Hào Ba (Dương) — Sự sáng của mặt trời dé. Chẳng gõ chậu sành mà hát, thì là cả già mà than, hung!",
      "Hào Tư (Dương) — Đột như thửa lai vậy, cháy vậy, chết vậy, bỏ vậy! Ñ",
      "Hào Năm (Âm) — Nước mắt giàn giụa vậy, ngậm ngùi than vậy, tốt! ĩ",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    31: H(
      "Trạch Sơn Hàm — Trời đất cảm mà muôn vật hóa sinh, đấng thánh nhân cảm lòng người mà thiên hạ hòa bình; xem cái thửa …",
      "Theo lời Thoán (Chu Dịch): Trời đất cảm mà muôn vật hóa sinh, đấng thánh nhân cảm lòng người mà thiên hạ hòa bình; xem cái thửa cảm mà tình của trời đất muôn vật có thể thấy vậy. _. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Cảm thửa ngón chân cái",
      "Hào Hai (Âm) — Cảm thửa bụng chân hung! Ở yên, tốt!",
      "Hào Ba (Dương) — Cảm thửa đùi, giữ thửa sự theo, đi thì đáng tiếc",
      "Hào Tư (Dương) — Chính bền thì tốt, sự ăn năn sẽ mất; càn càn đi lại, bạn theo sự nghĩ của mày",
      "Hào Năm (Dương) — Cảm thửa thăn thịt, không ăn năn",
      "Thượng (Âm) — Cảm thửa xương má, mép, lưỡi"
      ]
    ),
    32: H(
      "Lôi Phong Hằng — Quẻ Hằng hanh, lợi về sự chính, không lỗi, là vì lâu với thửa đạo vậy. Ñ Ñ",
      "Theo lời Thoán (Chu Dịch): Quẻ Hằng hanh, lợi về sự chính, không lỗi, là vì lâu với thửa đạo vậy. Ñ Ñ. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Đào sâu sự thường, trinh cũng hung, không thửa lợi",
      "Hào Hai (Dương) — Đạo của trời đất, thường lâu mà không thôi vậy",
      "Hào Ba (Dương) — Chẳng thường thửa đức, hoặc vâng đấy thẹn, trinh cũng đáng tiếc. i",
      "Hào Tư (Dương) — Săn không loài cầm",
      "Hào Năm (Âm) — Thường thửa đức, chính, đàn bà tốt, đàn ông hung",
      "Thượng (Âm) — Xốc thường, hung"
      ]
    ),
    33: H(
      "Thiên Sơn Độn — Cứng đương ngôi mà ứng, cũng thì đi vậy",
      "Theo lời Thoán (Chu Dịch): Cứng đương ngôi mà ứng, cũng thì đi vậy. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Trốn đuôi, nguy! Chớ dùng có thửa đi",
      "Hào Hai (Âm) — Giữ đó, dùng da trâu vàng không ai trút nổi?",
      "Hào Ba (Dương) — Vướng trốn, có tật nguy! Nuôi đầy tớ nàng hầu, tốt",
      "Hào Tư (Dương) — Yêu trốn, đấng quân tử tốt, kẻ tiểu nhân không. . 1",
      "Hào Năm — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Thượng (Dương) — Béo trốn, không gì không lợi"
      ]
    ),
    34: H(
      "Lôi Thiên Đại Tráng — Lớn mạnh lợi về sự chính, là cái lớn thì chính vậy; chính lớn mà tình trời đất có thể thấy được",
      "Theo lời Thoán (Chu Dịch): Lớn mạnh lợi về sự chính, là cái lớn thì chính vậy; chính lớn mà tình trời đất có thể thấy được. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Mạnh ở ngón chân, đi thì hung, có tin",
      "Hào Hai (Dương) — Trinh cát",
      "Hào Ba (Dương) — Kẻ tiểu nhân dùng mạnh, đấng quân tử dùng chẳng, chính nguy! Dê đực húc giậu, mắc thửa sửng",
      "Hào Tư — Chính thì tốt, ăn năn mất, phên bựt chẳng mắc, mạnh ở vành trục xe lớn",
      "Hào Năm (Âm) — Mất đê ở sự dễ không ăn năm",
      "Thượng (Âm) — Dê đực húc giậu, chẳng hay lui, chẳng hai toại, không thửa lợi, khó thì tốt"
      ]
    ),
    35: H(
      "Hỏa Địa Tấn — Quẻ Minh di lợi về khó nhọc trinh chính",
      "Theo lời Thoán (Chu Dịch): Quẻ Minh di lợi về khó nhọc trinh chính. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Dường tiến lên vậy, dường đun lại vậy, chính thì tốt, chẳng tin, khoan thai không lỗi",
      "Hào Hai (Âm) — Dường tiến vậy, dường sầu vậy, chính thì tốt, nhận phúc lớn ấy chưng thuở bà nội",
      "Hào Ba (Âm) — Mọi người tín, ăn năn mất",
      "Hào Tư (Dương) — Dường tiến vậy, con chuột đồng, chính bền, nguy!",
      "Hào Năm (Âm) — Ăn năn mất, mất được chớ lo, đi thì tốt, không gì không lợi. Ñ s",
      "Thượng (Dương) — Tiến thửa sửng, bui dùng đánh „ làng, lo thì tốt, không lỗi, trinh thì đáng tiếc"
      ]
    ),
    36: H(
      "Địa Hỏa Minh Di — Trong văn vẻ sáng láng mà ngoài mềm thuận để đội nạn lớn, vua Văn dùng cách đó",
      "Theo lời Thoán (Chu Dịch): Trong văn vẻ sáng láng mà ngoài mềm thuận để đội nạn lớn, vua Văn dùng cách đó. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Sáng đau chưng bay; đủ thửa cánh; đấng quân tử chưng đi, ba ngày chẳng ăn; có thửa đi; người chủ có nói",
      "Hào Hai — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Hào Ba (Dương) — Sáng đau chưng cuộc săn bên nam được thừa đầu lớn, chẳng khá kíp chính",
      "Hào Tư (Âm) — Vào chưng bụng bên tả được cái lòng sáng đau: chưng ra cửa sân",
      "Hào Năm (Âm) — Hào Sáu Năm, ông Cơ Tử chưng sáng đau, lợi về chính bền",
      "Thượng (Âm) — Chẳng sáng, tối đầu lên chưng trời, sau vào chưng đất. Ñ s"
      ]
    ),
    37: H(
      "Phong Hỏa Gia Nhân — Quẻ Khuê, việc nhỏ tốt",
      "Theo lời Thoán (Chu Dịch): Quẻ Khuê, việc nhỏ tốt. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Ngăn ngửa có nhà, ăn năn mất",
      "Hào Hai (Âm) — Không thửa thỏa, ở trong, chủ việc ăn uống, chính tốt. Ñ",
      "Hào Ba (Dương) — Người nhà nem nép (?), hối dữ, tốt: vợ con hơn hớn, sau chót thẹn tiếc",
      "Hào Tư (Âm) — Giàu nhà, cả tốt",
      "Hào Năm (Dương) — Vua đến có nhà, chớ lo, tốt",
      "Thượng (Dương) — Có tin, đường oai nghiêm vậy, trọn tốt. Ñ"
      ]
    ),
    38: H(
      "Hỏa Trạch Khuê — Đẹp lòng mà bám vào sáng, mềm tiến mà đi lên, được giữa mà ứng với cứng, vì vậy việc nhỏ tốt",
      "Theo lời Thoán (Chu Dịch): Đẹp lòng mà bám vào sáng, mềm tiến mà đi lên, được giữa mà ứng với cứng, vì vậy việc nhỏ tốt. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Ăn năn mất, mất ngựa, chớ đuổi theo tự nhiên trở lại, thấy người ác, không lỗi",
      "Hào Hai (Dương) — Gặp chủ trong hẻm — không lỗi.",
      "Hào Ba (Âm) — Thấy xe kéo, thửa trâu kìm, thửa người gọt đầu và xéo mũi. Không đầu, có chót",
      "Hào Tư (Dương) — Lìa một mình, gặp người nguyên phù; nguy mà giao tin thì không lỗi.",
      "Hào Năm (Âm) — Ăn năn mất, thửa họ cắn da, đi, lỗi gì?",
      "Thượng (Dương) — Lìa cô thấy lợn đội bùn, chở ma một xe, trước giương chưng cung, sau tháo chưng cung, chẳng phải giặc, dâu gia, đi, gặp mưa thì tốt"
      ]
    ),
    39: H(
      "Thủy Sơn Kiển — Thấy hiểm mà biết đậu, khôn vậy thay!",
      "Theo lời Thoán (Chu Dịch): Thấy hiểm mà biết đậu, khôn vậy thay!. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Đi kiển, lại khen",
      "Hào Hai (Âm) — Tôi vua kiển kiển, chẳng phải cớ của mình. Ñ",
      "Hào Ba (Dương) — Đi kiển lại thì lại",
      "Hào Tư — Đi kiển, lại thì liền",
      "Hào Năm (Dương) — Cả kiển bạn lại",
      "Thượng (Âm) — Đi kiển lại lớn, tốt, lợi về sự thấy"
      ]
    ),
    40: H(
      "Lôi Thủy Giải — Quẻ Giải lợi Tây Nam, đi thì được người vậy",
      "Theo lời Thoán (Chu Dịch): Quẻ Giải lợi Tây Nam, đi thì được người vậy. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Vô Cửu",
      "Hào Hai (Dương) — Săn được ba con cáo, được tên vàng, chính bền thì tốt. Ñ",
      "Hào Ba (Âm) — Đội và cưỡi, dắt giặc đến, chính bền cũng đáng tiếc",
      "Hào Tư (Dương) — Giải ngốn chân cái mày, bằng đến ấy tin",
      "Hào Năm (Âm) — Đấng quân tử chỉ có giải, tốt, có tin chưng kẻ tiểu nhân. \\",
      "Thượng (Âm) — Ông dùng bắn chim cắt ở trên, tường cao, được nó, không gì không lợi"
      ]
    ),
    41: H(
      "Sơn Trạch Tổn — Chưng dùng gì? Hai quĩ' khá dùng hưởng",
      "Theo lời Thoán (Chu Dịch): Chưng dùng gì? Hai quĩ' khá dùng hưởng. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Xong việc', mau đi, không lỗi, châm chước mà bớt đấy. Ñ",
      "Hào Hai (Dương) — Lợi về chính bền, đi thì hung! Chớ bớt, thêm đấy! L c",
      "Hào Ba (Âm) — Ba người đi thì tổn một người, một người đi thì được thửa bạn. Ñ",
      "Hào Tư (Âm) — Tổn kỳ tôn, sử xuyền hữu hỷ, nguyên cát, vô",
      "Hào Năm (Âm) — Hoặc ích cho đấy, chưng con rùa mười bằng' chẳng hay trái, cả tốt!",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    42: H(
      "Phong Lôi Ích — Lợi có thửa đi, trung chính có phúc",
      "Theo lời Thoán (Chu Dịch): Lợi có thửa đi, trung chính có phúc. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Lợi dùng làm việc lớn, cả tốt, không lỗi. ĩ c",
      "Hào Hai (Âm) — Hoặc ích đấy, chưng rùa mười bằng' chẳng hay trái, vĩnh viễn chính bền, tốt, vua dùng hưởng chưng trời, tốt!",
      "Hào Ba (Âm) — Ích đấy, dùng việc hung, không lỗi, có tin, đường giữa, bảo tước. Công dùng ngọc khuê",
      "Hào Tư (Âm) — Đường giữa, tâu tước công theo, lợi dùng làm tựa, dời nước. Ñ Ñ GII NGHIỊA",
      "Hào Năm (Dương) — Có tin lòng ơn, chớ hỏi, cả tốt, có tin, ơn đức ta",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    43: H(
      "Trạch Thiên Quyết — Giơ chưng sân vua, hào mềm cưỡi năm hào cứng vậy. _¬",
      "Theo lời Thoán (Chu Dịch): Giơ chưng sân vua, hào mềm cưỡi năm hào cứng vậy. _¬. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Mạnh chưng ngón chân trước, đi thẳng được, là lỗi",
      "Hào Hai (Dương) — Sợ kêu, đêm hôm có quân, chớ ngại",
      "Hào Ba (Dương) — Mạnh chưng gồ má, có sự bung, đấng quân tử quyết quyết, đi một mình, gặp mưa, đường ướt, có giận, không lỗi",
      "Hào Tư (Dương) — Đít không da, thửa đi chật vật, dắt dê, ăn năn mất, nghe nói chẳng tin",
      "Hào Năm (Âm) — Rau sam quyết quyết, đường giữa không lỗi",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    44: H(
      "Thiên Phong Cấu — Chớ dùng lấy con gái, chẳng khá cùng dài lâu vậy",
      "Theo lời Thoán (Chu Dịch): Chớ dùng lấy con gái, chẳng khá cùng dài lâu vậy. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Buộc chưng neo sắt, chính tốt, có thửa đi, thấy hung, con lợn còm tin nhảy nhót",
      "Hào Hai (Dương) — Bọc có cá, không lỗi chẳng lợi khách. \\ x",
      "Hào Ba (Dương) — Đít không da, thửa đi chật vật, nguy! Không lỗi lớn. Ñ",
      "Hào Tư — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Hào Năm (Dương) — lấy cây kỷ bọc quả dưa, ngậm văn vẻ, có sa tự trời. Ñ",
      "Thượng (Dương) — Gặp thửa sừng, đáng tiếc, không lỗi"
      ]
    ),
    45: H(
      "Trạch Địa Tụy — Lợi thấy bậc người lớn, hạnh, lợi về chính bền",
      "Theo lời Thoán (Chu Dịch): Lợi thấy bậc người lớn, hạnh, lợi về chính bền. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Có tin, không chót, bèn loạn, bèn họp, bằng kều, một nắm làm cười, chớ 1o, đi không lỗi",
      "Hào Hai (Âm) — Dẫn tốt, không lỗi, tin bèn lời, dùng tế Thược. Ñ Ò",
      "Hào Ba (Âm) — Dường họp vậy, dường than vậy không thửa lợi, đi không lỗi, hơi tiếc",
      "Hào Tư (Dương) — Cả tốt, không lỗi",
      "Hào Năm (Dương) — Họp có ngôi, không lỗi, chẳng tin, cả, dài, chính, ăn năn mất. Ñ Ò",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    46: H(
      "Địa Phong Thăng — Dùng thấy người lớn, chớ 1o, có phúc vậy, đi về phương Nam tốt, chí được thi hành vậy",
      "Theo lời Thoán (Chu Dịch): Dùng thấy người lớn, chớ 1o, có phúc vậy, đi về phương Nam tốt, chí được thi hành vậy. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Tin lên, cả tốt",
      "Hào Hai (Dương) — Tin bèn lợi, dùng tế Thược, không lỗi",
      "Hào Ba (Dương) — Lên làng trống không",
      "Hào Tư (Âm) — Vua dùng hưởng ở núi Kỳ, tốt, không lỗi",
      "Hào Năm (Âm) — Chính bền, tốt, lên thềm'",
      "Thượng (Âm) — Tối lên, lợi về sự chính bền chẳng nghĩ. Ñ c"
      ]
    ),
    47: H(
      "Trạch Thủy Khốn — Hiểm mà đẹp lòng, khốn mà không mất cái hanh của mình, chỉ có đấng quân tử như thế chăng?",
      "Theo lời Thoán (Chu Dịch): Hiểm mà đẹp lòng, khốn mà không mất cái hanh của mình, chỉ có đấng quân tử như thế chăng?. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Đít khốn chưng trồi cây, vào chưng hang tối, ba năm chẳng thấy",
      "Hào Hai (Dương) — Khốn chưng rượu cơm, cái phất đỏ đương lại, lợi dùng cúng tế, đi hung không lỗi",
      "Hào Ba — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Hào Tư (Dương) — Lại thong thả, khốn chưng xe sắt, đáng tiếc! có chót",
      "Hào Năm (Dương) — Xẻo mũi, chặt chân, khốn chưng cái phất' đỏ, bèn thong thả có đẹp lòng, lợi dùng tế tự",
      "Thượng (Âm) — Khốn chưng cây sắn dây, nhưng cheo leo, rằng: động ăn năn, có ăn năn, đi tốt"
      ]
    ),
    48: H(
      "Thủy Phong Tỉnh — Quẻ Tỉnh, đổi làng chẳng đổi giếng, không mất không được, đi lại giếng giếng' ¡",
      "Theo lời Thoán (Chu Dịch): Quẻ Tỉnh, đổi làng chẳng đổi giếng, không mất không được, đi lại giếng giếng' ¡. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Giếng bùn chẳng ăn, giếng cũ không chim",
      "Hào Hai (Dương) — Giếng hang, bắn loài ếch nhái', vò nát đò. x",
      "Hào Ba (Dương) — Giếng trong chẳng ăn, làm sự bùi ngùi cho lòng ta, khá dùng múc nước; vua sáng, cùng chịu thửa phúc",
      "Hào Tư (Âm) — Giếng xây bờ, không lỗi",
      "Hào Năm (Dương) — Giếng mát, suối lạnh, ăn",
      "Thượng (Âm) — Giếng thu, chớ chùm, có tin, cả tốt"
      ]
    ),
    49: H(
      "Trạch Hỏa Cách — Hết ngày bèn tin, đổi mà tin đó",
      "Theo lời Thoán (Chu Dịch): Hết ngày bèn tin, đổi mà tin đó. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Giàng bó dùng da trâu vàng",
      "Hào Hai (Âm) — Hết ngày bèn đổi đấy, đi tốt, không lỗi",
      "Hào Ba (Dương) — Đi hung, chính nguy, nói đổi ba nên có tin. Ñ",
      "Hào Tư (Dương) — Ăn năn mất, có tin đổi mệnh tốt",
      "Hào Năm (Dương) — Người lớn cọp biến, chưa xem có tim",
      "Thượng (Âm) — Đấng quân tử beo biến, kẻ tiểu nhân đổi mặt, đi hung, ở chính"
      ]
    ),
    50: H(
      "Hỏa Phong Đỉnh — Nhún mà tai mắt suốt sáng, mềm tiến mà đi lên được giữa mà ứng nhau với hào cứng cho nên cả hanh",
      "Theo lời Thoán (Chu Dịch): Nhún mà tai mắt suốt sáng, mềm tiến mà đi lên được giữa mà ứng nhau với hào cứng cho nên cả hanh. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Vạc chổng chân, lợi ra vật hư xấu, được, nàng hầu, lấy thửa con, không lỗi. Nghĩa là cái đạo cùng tột, không có ngừng đọng",
      "Hào Hai (Dương) — Vạc có cái chứa, kẻ thù ta có tật, chẳng ta hay tới, tốt!",
      "Hào Ba (Dương) — Tai vạc đổi, thửa đi lấp, mỡ con chim trĩ không ăn, đang mưa, ăn năn về thiếu, chọn tốt",
      "Hào Tư (Dương) — Vạc gẫy chân, đổ đồ ăn của Ông, thứa tột giết kín' hung!",
      "Hào Năm (Âm) — Vạc tai vàng, quai màu vàng, lợi về chính bền",
      "Thượng (Dương) — Đỉnh quai ngọc, cả tốt, không gì không lợi. Ñ Ò"
      ]
    ),
    51: H(
      "Lôi Sơn Chấn — Nhức kinh trăm dậm, kinh xa mà sợ gần vậy",
      "Theo lời Thoán (Chu Dịch): Nhức kinh trăm dậm, kinh xa mà sợ gần vậy. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Nhức lại ngơm ngớp, sau cười nói khanh khách, tốt. 1 Theo Trình Di, chữ này muốn chỉ về con trưởng của vua chúa",
      "Hào Hai (Âm) — Nhức lại, nguy đồ (?) mất của, lên chân chín gò, chớ đuổi, bảy ngày được",
      "Hào Ba (Âm) — Nhức, thom thỏm, nhức đi, không tội",
      "Hào Tư (Âm) — Nhức bèn đắm",
      "Hào Năm (Âm) — Nhức đi lại nguy, đồ (?) không mất cái có",
      "Thượng (Âm) — Nhức xơ xác, trông ngơ ngác, đi thì hung; nhức chẳng chưng thửa mình, chưng thửa láng giêng, không lỗi, dâu gia có nói"
      ]
    ),
    52: H(
      "Sơn Lôi Cấn — Đậu thửa đậu, là đậu thửa chốn vậy",
      "Theo lời Thoán (Chu Dịch): Đậu thửa đậu, là đậu thửa chốn vậy. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Đậu thửa ngón chân, không lỗi, lợi về dài lâu chính bền",
      "Hào Hai (Âm) — Đậu thửa bụng chân, chẳng cứu thửa theo, thửa lòng chăng sướng",
      "Hào Ba (Dương) — Đậu thửa hạn, xé thửa thăn, nguy hun lòng. Ñ",
      "Hào Tư (Âm) — Đậu thửa mình, không lỗi",
      "Hào Năm (Âm) — Đậu thửa mép, nói có thứ tự, ăn năn mất. S",
      "Thượng (Dương) — Dầy đậu, tốt"
      ]
    ),
    53: H(
      "Phong Sơn Tiệm — Tiến được ngôi, đi có công vậy",
      "Theo lời Thoán (Chu Dịch): Tiến được ngôi, đi có công vậy. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Con sếu tiến chưng bến, trẻ nhỏ nguy, có nói, không lỗi",
      "Hào Hai — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Hào Ba (Âm) — Con sếu tiến chưng đất liền, chồng đi chẳng lại, vợ chửa chẳng nuôi, hung, lợi về chống giặc",
      "Hào Tư (Âm) — Con sếu tiến chưng cây, hoặc được thửa cành ngang, không lỗi",
      "Hào Năm (Dương) — Con sếu tiến chưng gò, vợ ba năm chẳng chửa, trọn chẳng gì thắng, tốt",
      "Thượng (Dương) — Con sếu tiến chưng đường mây, lộng nó khá dùng làm miều cờ, tốt"
      ]
    ),
    54: H(
      "Lôi Trạch Quy Muội — Đẹp lòng mà động, người về là em gái vậy; đi hung ngôi chẳng đáng vậy; không thửa lợi, mềm cưỡi …",
      "Theo lời Thoán (Chu Dịch): Đẹp lòng mà động, người về là em gái vậy; đi hung ngôi chẳng đáng vậy; không thửa lợi, mềm cưỡi cứng vậy. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Em gái về nhà chồng bằng vợ lẽ, quẻ biết xẻo, đi tốt",
      "Hào Hai (Dương) — Chột biết trông, lợi về sự chính bền của bậc u nhân",
      "Hào Ba (Âm) — Em gái về bằng sự đợi, lại về bằng vợ lẽ",
      "Hào Tư (Dương) — Em gái về nhà chồng lỗi hẹn, chậm về có thời. :",
      "Hào Năm (Âm) — Vua Đế Ất gả chồng em gái, vạt áo của vua nó không đẹp bằng vạt áo của vợ lẽ nó. Mặt trăng hầu tuần vọng, tốt!",
      "Thượng (Âm) — Con gái vâng giỏ, không đồ đựng; con trai giết dê, không máu; không thửa lợi"
      ]
    ),
    55: H(
      "Lôi Hỏa Phong — Mặt trời giữa thì dé, mặt trăng đầy thì khuyết trời đất đầy rỗng, cùng thì cùng tiêu sinh, mà phương …",
      "Theo lời Thoán (Chu Dịch): Mặt trời giữa thì dé, mặt trăng đầy thì khuyết trời đất đầy rỗng, cùng thì cùng tiêu sinh, mà phương chỉ với người? „ Phương chỉ với quỷ thần?. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Gặp thử chủ sánh dẫn đều không lỗi, đi có chuộng",
      "Hào Hai (Âm) — Thịnh thửa trướng mặt trời giữa thấy sao Đẩu, đi được ngờ ghét, có tin dường mở ra vậy tốt",
      "Hào Ba (Dương) — Thịnh thửa màn, mặt trời giữa thấy sao Mạt, gãy thửa cánh tay phải, không lỗi. i",
      "Hào Tư (Dương) — Thịnh thứa trướng, mặt trời giữa thấy sao Đẩu, gặp thửa chủ ngang tốt",
      "Hào Năm (Âm) — Lại đẹp có phúc khen, tốt",
      "Thượng (Âm) — Thịnh thửa mái, che thửa nhà, nhòm thửa cửa, hiu quạnh thửa không người, ba năm chẳng thấy, hung"
      ]
    ),
    56: H(
      "Hỏa Sơn Lữ — Thì nghĩa của quẻ Lữ lớn vậy thay!",
      "Theo lời Thoán (Chu Dịch): Thì nghĩa của quẻ Lữ lớn vậy thay!. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Hành lữ nhỏ mọn, ấy là cái lấy vạ",
      "Hào Hai (Âm) — Hành lử tới chỗ trọ, ôm thửa của, được thằng nhỏ, đầy tớ chính bền",
      "Hào Ba (Dương) — Hành lữ cháy thửa nhà trợ, mất thửa thằng nhỏ, đầy tớ, chính bền nguy",
      "Hào Tư (Dương) — Hành lữ chưng ở, được thửa của búa, lòng ta chẳng sướng",
      "Hào Năm (Âm) — Bắn chim trĩ, một phát tên mất, chọn lấy khen mệnh. ĩ",
      "Thượng (Dương) — Chim cháy thửa tổ, kẻ hành lữ trước cữời, sau kêu gào, mất trâu chưng dễ dàng, hung!"
      ]
    ),
    57: H(
      "Thuần Tốn — Quẻ Đoái hanh, lợi về chính bền",
      "Theo lời Thoán (Chu Dịch): Quẻ Đoái hanh, lợi về chính bền. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Tiến lui, lợi về sự chính bền của người võ. Ñ s",
      "Hào Hai (Dương) — Cương tốn hồ trung chính Nhị chí hành, nhu giai",
      "Hào Ba (Dương) — Liền nhún, đáng tiếc",
      "Hào Tư (Âm) — Ấn năn mất, săn được ba phẩm",
      "Hào Năm (Dương) — Chính bền tốt, ăn năn mất, không gì lợi, không đầu có chót, trước canh ba ngày, sau canh ba ngày tốt! † Ngày xưa, vua đi săn, thường dùng quân lính bổ vây, rồi cho xe ngựa xông vào, trên",
      "Thượng — xem Thế–Ứng / Nạp Giáp trên bảng hào."
      ]
    ),
    58: H(
      "Thuần Đoài — Quẻ Hoán hanh, vua đến có miếu, lợi sang sông lớn, lợi về chính bền. : Ñ",
      "Theo lời Thoán (Chu Dịch): Quẻ Hoán hanh, vua đến có miếu, lợi sang sông lớn, lợi về chính bền. : Ñ. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Hòa đẹp lòng, tốt!",
      "Hào Hai (Dương) — Tin đẹp lòng, tốt ăn năn mất",
      "Hào Ba (Âm) — Lại đẹp lòng hung!",
      "Hào Tư (Dương) — Đắn đo đẹp lòng chưa yên, thẳng ghét, có mừng. Ñ Ò",
      "Hào Năm (Dương) — Tin chung đẽo, có nguy",
      "Thượng (Âm) — Dẫn đẹp lòng"
      ]
    ),
    59: H(
      "Phong Thủy Hoán — Vua đến có miếu, vua bèn ở trong vậy",
      "Theo lời Thoán (Chu Dịch): Vua đến có miếu, vua bèn ở trong vậy. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Vớt ngựa mạnh, tốt",
      "Hào Hai (Dương) — Tan chạy tới ghế — hối hết.",
      "Hào Ba (Âm) — Tan thửa mình, không ăn năn",
      "Hào Tư (Âm) — Tan thửa đàn, cả tốt; tan có gò, chẳng phải thường thửa nghĩ",
      "Hào Năm (Dương) — Tan mồ hôi lớn hiệu — vua cư không lỗi.",
      "Thượng (Dương) — Tan thửa máu đi, rùng rợn ra, không lỗi"
      ]
    ),
    60: H(
      "Thủy Trạch Tiết — Cá lợn tốt, lợi sang sông lớn, lợi về chính bền. : ĩ",
      "Theo lời Thoán (Chu Dịch): Cá lợn tốt, lợi sang sông lớn, lợi về chính bền. : ĩ. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Chẳng ra sân cửa, không lỗi",
      "Hào Hai (Dương) — Chẳng ra sân cổng, hung",
      "Hào Ba (Âm) — Chăng dè dặt vậy, thì than thở vậy, không lỗi",
      "Hào Tư — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Hào Năm (Dương) — Sự dè dặt ngọt, tốt, đi có chuộng",
      "Thượng (Âm) — Sự dè dặt khổ, chính bền hung, ăn năn mất"
      ]
    ),
    61: H(
      "Phong Trạch Trung Phu — Quẻ Tiểu quá hanh, lợi về chính bền",
      "Theo lời Thoán (Chu Dịch): Quẻ Tiểu quá hanh, lợi về chính bền. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Dương) — Lo tốt, có khác, chẳng yên",
      "Hào Hai — xem Thế–Ứng / Nạp Giáp trên bảng hào.",
      "Hào Ba (Âm) — Được kẻ địch, hoặc khua trống, hoặc thôi, hoặc khóc hoặc múa. Ñ",
      "Hào Tư (Âm) — Mặt trăng hầu tuần vọng, đôi ngựa mất, không lỗi. \\",
      "Hào Năm (Dương) — Có tin dường co quắp vậy, không lỗi",
      "Thượng (Dương) — Tiếng cánh lên chưng trời, chính bền hung"
      ]
    ),
    62: H(
      "Lôi Sơn Tiểu Quá — Quá để lợi về chính bền, cùng thì đi vậy",
      "Theo lời Thoán (Chu Dịch): Quá để lợi về chính bền, cùng thì đi vậy. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Chim bay lấy hung",
      "Hào Hai (Âm) — Quá thửa ông, gặp thửa bà; chăng kịp thửa vua, gặp thửa bề tôi, không lỗi",
      "Hào Ba (Dương) — Chẳng quá ngừa đó, theo hoặc hại đó, hung! Ñ s",
      "Hào Tư (Dương) — không lỗi chẳng quá gặp đấy, đi nguy, ắt răn, chớ dùng dài lâu chính bền",
      "Hào Năm (Âm) — Mây dầy chẳng mưa, ở cõi tây ta, ông bắn lấy nó ở hang",
      "Thượng (Âm) — Chăng gặp, quá đấy, chim bay lìa đấy, hung, ấy rằng vạ tội"
      ]
    ),
    63: H(
      "Thủy Hỏa Ký Tế — Quẻ Vị tế hanh, con cáo nhỏ hầu sang, ướt thửa đuôi, không thửa lợi. Ñ ĩ",
      "Theo lời Thoán (Chu Dịch): Quẻ Vị tế hanh, con cáo nhỏ hầu sang, ướt thửa đuôi, không thửa lợi. Ñ ĩ. Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ — Đầu tốt, mềm được giữa vậy; chót đậu thì loạn, thửa đạo cùng vậy. Ñ s",
      "Hào Hai (Dương) — Lợi về chính bền, cứng mềm chính mà ngôi đáng vậy",
      "Hào Ba (Dương) — Vua Cao Tông đánh nước Quỉ Phương, ba năm được đấy, kẻ tiểu nhân chớ dùng",
      "Hào Tư (Âm) — Ướt có áo giẻ, trọn ngày răn",
      "Hào Năm (Dương) — Láng giềng bên Đông giết trâu, chẳng bằng láng giềng bên Tây tế Thược, thật chịu thửa phúc",
      "Thượng (Âm) — Ướt thửa đầu, nguy!"
      ]
    ),
    64: H(
      "Hỏa Thủy Vị Tế — ",
      "Theo lời Thoán (Chu Dịch): . Một lần gieo = một quẻ (hai quái đơn chồng nhau). Hỗ và Biến là cách nhìn thêm của cùng quẻ đó — không phải gieo thêm. Xem Thời trước, rồi đức hào; đối chiếu Thế–Ứng · Nạp Giáp.",
      [
      "Sơ (Âm) — Ướt thửa đuôi, tiếp đáng!",
      "Hào Hai (Dương) — Kéo thửa bánh xe, chính bền, tốt",
      "Hào Ba (Âm) — Chưa sang đi hung, lợi về sang sông lớn",
      "Hào Tư (Dương) — Chính bền, ăn năn mất, nhức dùng đánh nước Quỉ Phương, ba năm, có thưởng chưng nước lớn",
      "Hào Năm (Dương) — Chính bền tốt, không ăn năn, sự sáng của đấng quân tử, có tin tốt. i",
      "Thượng (Dương) — Có tin chưng uống rượu, không lỗi, ướt thửa đầu, có tin, mất phải"
      ]
    )
  };

  function getHex(kw) {
    return HEX[kw] || null;
  }

  function getHao(kw, pos1to6) {
    const h = HEX[kw];
    if (!h || !h.hao) return "";
    return h.hao[pos1to6 - 1] || "";
  }

  function buildLuan(analysis) {
    const p = analysis.primary;
    const c = analysis.changed;
    const m = analysis.mutual;
    const hex = getHex(p.kw);
    const parts = [];
    const moveCount = (p.rows || []).filter((r) => r.move).length;

    parts.push({
      title: "Tổng quan quẻ chính",
      body:
        (hex
          ? `${hex.tomTat}\n\n${hex.tongQuan}`
          : `${p.name} — cung ${p.meta.palace} (${p.meta.palaceWx}), ${p.meta.genLabel}.`) +
        `\n\nHạ ${p.lower.name} / Thượng ${p.upper.name} · Cung ${p.meta.palace} · ${p.meta.genLabel} · Thế hào ${p.meta.shi} · Ứng hào ${p.meta.ying}.`
    });

    parts.push({
      title: "Chính · Hỗ · Biến",
      body:
        `Quẻ chính: ${p.name} — đúng 6 hào vừa gieo.\n` +
        `Hỗ quái: ${m.name} — lấy khí giữa (hào 2–5) để xem diễn biến trong cuộc.\n` +
        `Biến quẻ: ${c.name} — ${moveCount ? "các hào động đổi âm/dương, hướng kết" : "không hào động nên trùng quẻ chính"}.\n\n` +
        (getHex(c.kw)?.tomTat && moveCount ? getHex(c.kw).tomTat : "")
    });

    const moves = (p.rows || []).filter((r) => r.move);
    if (moves.length) {
      const lines = moves.map((r) => {
        const text = getHao(p.kw, r.pos);
        return `Hào ${r.pos} (${r.tu || "động"} · ${r.lucThan} · ${r.na}): ${text || "Hào động — xem biến quái."}`;
      });
      parts.push({
        title: "Hào động (trọng tâm)",
        body:
          lines.join("\n\n") +
          "\n\nNhiều hào động: ưu tiên Thế/Ứng động và hào cao; đối chiếu quẻ biến."
      });
    } else if (hex) {
      parts.push({
        title: "Không hào động — đức toàn quẻ",
        body: hex.hao.join("\n")
      });
    }

    const shi = p.rows.find((r) => r.tu === "Thế");
    const ying = p.rows.find((r) => r.tu === "Ứng");
    if (shi && ying) {
      parts.push({
        title: "Thế – Ứng",
        body:
          `Thế (ta / chủ sự) hào ${shi.pos}: ${shi.lucThan} · ${shi.na} · ${shi.lucThu}${shi.move ? " · ĐỘNG" : ""}.\n` +
          `Ứng (người / việc đối) hào ${ying.pos}: ${ying.lucThan} · ${ying.na} · ${ying.lucThu}${ying.move ? " · ĐỘNG" : ""}.\n\n` +
          "Sinh hợp thì xuôi; khắc xung thì trở ngại — xem thêm ngày Can Chi và Lục Thú."
      });
    }

    const day = analysis.day;
    let dayBody =
      `Ngày ${day.can} ${day.chi}` +
      (analysis.term
        ? ` · Tiết khí: ${analysis.term.term} · tháng kiến ${analysis.term.monthChi}`
        : "") +
      ".\nLục Thú khởi từ Can ngày (cột Thú trên bảng).";
    parts.push({ title: "Ngày & Thời", body: dayBody });

    if (analysis.form?.question) {
      parts.push({
        title: "Ứng với câu hỏi",
        body:
          `Về «${analysis.form.question}»: lấy hào động + Thế–Ứng làm chủ đáp; ` +
          `Lục Thân gợi loại sự (Tử Tôn, Thê Tài, Quan Quỷ…). Giữ chính — «lợi trinh».`
      });
    }

    parts.push({
      title: "Nguồn",
      body:
        "Lời luận đối chiếu Chu Dịch (Trình Di · Chu Hy; bản Ngô Tất Tố). " +
        "Bảng hào theo Kinh Phòng (Bát cung · Thế–Ứng · Nạp Giáp · Lục Thân/Thú). " +
        "Gieo 3 đồng = bốn tượng hào (Lão/Thiếu Dương–Âm), tương đương phép cỏ thi. Tham khảo — không thay tự xét thực tế."
    });

    return parts;
  }

  window.KinhDichLuan = {
    HEX,
    getHex,
    getHao,
    buildLuan,
    source: "chu-dich-ngo-tat-to"
  };
})();
