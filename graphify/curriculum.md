# Chương trình học (lớp → môn → chương)

**Mục đích:** điều hướng phân cấp cho nhiều lớp/môn/chương.

**File chính:** `js/curriculum.js` (`GRADES`, `findSubject`), `js/screens/home.js` (`homeScreen`, `subjectScreen`, `cuuChuongScreen`).

**Luồng:** `#/` (chọn lớp, thẻ môn) → `#/subject/<id>` (chương theo nhóm) → `href` của chương (bảng cửu chương: `#/topic/cuu-chuong`).

**Thêm chương mới:** làm màn hình, thêm route trong `js/app.js`, rồi gán `href` cho chương trong `GRADES` (chương không có `href` tự hiện "🔒 Sắp có" + toast). Tích vào `TODO.md`.

**Chọn lớp:** `GRADES` có Lớp 1 (`toan1`) và Lớp 3 (`toan3`). Tab lớp ở trang chủ ghi `state.settings.grade` (mặc định `lop3`) rồi vẽ lại trang chủ.
`subjectOfTopic(id)` tìm môn chứa chương → nút quay lại của màn chương/luyện (xem [[lop1]]).

**Lưu ý:** môn không có chương nào có `href` thì thẻ môn bị khoá. Tiến độ môn: `toan3` theo bảng cửu chương, môn khác theo tổng sao các chương đã có bài.

## Liên quan
[[routing]] · [[games]] · [[practice-learn]] · [[lop1]]
