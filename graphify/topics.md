# Chương học dạng luyện tập (topics)

**Mục đích:** 15 chương Toán lớp 3 (ngoài bảng cửu chương): Con cần nhớ + Luyện tập nhiều dạng bài + Trò chơi.

**File chính:**
- `js/topics/numbers.js`, `js/topics/measure.js` (Đo lường), `js/topics/shapes.js`: định nghĩa chương. `js/topics/index.js`: `TOPICS` theo id.
- `js/topics/util.js`: `rnd`, `pickOne`, `shuffle`, `fmt`, `mix([[fn, trọng số nguyên]])` (rút thăm theo túi: mỗi dạng w lá, rút hết mới xáo lại → các dạng/phần ra đều; `quizScreen` gán `make.key` = id chương/phần nên túi (chỉ số dạng) lưu ở `state.bags`, tắt app vẫn rút tiếp), `gq()` (câu trò chơi), `numChoice()` (câu đáp án số → 4 lựa chọn; dùng cho câu ghi nhớ/đọc hình/đếm, câu cần tính thì giữ `max`), `wrongNums`, `FRIENDS`, `THINGS`.
- `js/topics/draw.js`: SVG dạng chuỗi — `balance`, `ruler`, `thermometer`, `weights`, `shape`, `shapeField`, `polygonPick` (tự tính góc vuông), `place`, `cubeStack`, `box`, `fracShape`, `itemGrid`, `shareSvg`, `tapLine`, `tapDot`.
- `js/ui/kinds.js`: `renderKind(q, done, makePad)`, `colSteps`, `divSteps`, `picture`.
- `js/screens/topic.js`: `topicScreen` (`#/topic/<id>`), `quizScreen` (`#/quiz/<id>`, cuối màn có khung *Con cần nhớ* `tipsBox()` — tips của phần, không có thì của chương; mở/thu gọn lưu ở `state.settings.tipsOpen`, chưa chọn thì điện thoại thu gọn), `topicStars`.

**Định nghĩa chương:** `{ id, title, emoji, tips, make(), game() }`.
- `make()` trả câu luyện `{ kind, text, svg?, answer, show?, explain, tilt? }`; `kind`:
  `choice` (`choices`: chuỗi hoặc `{ value, svg, label }`, `tf: true` cho Đúng/Sai) · `num` (`max`, `unit`) ·
  `column` (`col: { op: '+'|'-'|'×', a, b }`) · `divide` (`div: { a, b }`) · `pick` (svg có `data-k`, `pick: { multi, correct }`) ·
  `paint` (svg có `data-k` + `.part`, `paint: { need }`) · `order` (`order: { items, asc }`) · `steps` (`steps: [câu con choice/num]`).
  Không ghi `kind` thì tự suy: có `choices` → choice, không → num.
  **Câu `num` không có phép đặt tính tự đổi thành choice 4 lựa chọn** (`autoChoice` trong `renderKind`); muốn giữ bàn phím ghi `keypad: true`, muốn tắt nút đặt tính ghi `calc: []`.
- `numbers.js` có `readNum(n)` (đọc số 100–999 bằng chữ: linh, mốt, tư, lăm) và `digits(n)` → [trăm, chục, đơn vị]; dạng bài bám theo sách giáo khoa (dãy số, chum chạm chọn, chuỗi mũi tên, toán 2 bước).
- **Nháp đặt tính** (`withScratch` trong `kinds.js`): câu `choice`/`num`/`pick` có phép + − (từ `q.calc`, hoặc `q.calcText ?? q.text`; bỏ qua nếu có ×, :, ngoặc, "nhẩm", "gọi là gì") có nút ✍️ Đặt tính. Chuỗi a + b − c → đặt tính lần lượt, dùng kết quả trước. Nháp dùng `makePad` riêng; đóng nháp thì `el.remount()` tạo lại bàn phím của câu `num`.
- **Tính từng bước biểu thức** (`withExpr`/`findExprs`/`exprSteps` trong `kinds.js`): câu `choice`/`num`/`pick` (không có `q.calc`) có biểu thức ≥2 phép tính trong đề (`calcText ?? text`, nhãn `A:`…`D:` thành tên) hoặc trong đáp án → nút 🧮 Tính từng bước, được ưu tiên hơn nháp đặt tính cũ. `exprSteps` tính theo thứ tự ở trường (ngoặc trong cùng → × : → + −, trái sang phải); kết quả âm/chia không hết → bỏ qua. Mỗi bước nhập bằng bàn phím số, số lớn có nút ✍️ Đặt tính (`column`/`divide`). Xong biểu thức → ghi chú + `= giá trị` dưới đáp án tương ứng; cái cân (`q.tilt`) đặt tên Đĩa trái/phải. Không bắt buộc; chọn sai mà chưa dùng → nhắc lần sau.
- **Gợi ý từng bước** (`withHints` trong `kinds.js`): câu có `q.hints: [{ text, svg }]` → nút 💡 Gợi ý i/n; mỗi lần bấm thêm 1 dòng gợi ý và (nếu có `svg`) thay hình `.topic-pic` trên đề. Dùng cho phần Đồng hồ: `clock(h, m, o)` trong `measure.js` có tuỳ chọn `ring` (vòng số phút), `hour` (kim ngắn cam), `minHl`, `arc: [phút, số phút]` (cung vàng chia khoảng 5 phút, qua số 12 đổi xanh), `move` (kim chạy hết cung, SMIL). `readHints`/`pmHints` dùng chung cho các dạng.
- **Phần (parts)**: chương có `parts: [{ id, title, emoji, make }]` (vd Đo lường: do-dai, khoi-luong, dung-tich, nhiet-do, dong-ho, ngay-thang) → `topicScreen` hiện nút "Luyện từng phần" tới `#/quiz/<id>.<phần>`; `make` của chương trộn mọi phần. Sao lưu `state.topics['<id>.<phần>']` và nâng `state.topics[id]`. `measure.js` có `clock(h, m)` (đồng hồ kim), cân đồng hồ, can dầu; phần Ngày-tháng-thứ có `calendar(y, mo, hl)` (tờ lịch thật theo năm hiện tại), `twoWeeks`, `dayStrip`.
- `game()` trả câu trò chơi `{ text (ngắn, cho thẻ lật), ask, answer: số, wrong: [3 số], reveal }` — dùng `gq()`.

**Luồng luyện:** 10 câu, mỗi câu `renderKind` → `done(ok, { corrected })`. `corrected`: bé đã tự sửa trong bài (đặt tính, sắp xếp, nhiều bước) → khen + giải thích, không hiện "đáp án đúng". Sai lần đầu → thêm 1 câu cùng chương cuối lượt. `q.tilt` (−1/0/1) làm cân nghiêng sau khi trả lời. Sao: ≥90% đúng lần đầu 3⭐, ≥70% 2⭐ → `state.topics[id]`.

**Trò chơi:** xem [[games]] — `source(key)` với key `t-<id>` gọi `topic.game()`.

**Lưu ý/bẫy:**
- Câu trả lời chương không đi qua `answer()` của [[leitner]] (chỉ dành cho 160 phép cửu chương).
- SVG là chuỗi do app sinh, gán `innerHTML` an toàn — không chèn dữ liệu người dùng.
- Mỗi câu tạo numpad mới qua `makePad` (tắt numpad cũ) vì numpad nghe phím toàn trang.
- Vòng lặp sinh số ngẫu nhiên phải chắc chắn dừng (từng bị treo ở bài sắp xếp số).
- Kiểm thử: chép `js/` sang thư mục tạm, đổi đuôi `.mjs`, chạy node sinh vài nghìn câu mỗi chương để soát NaN, đáp án không có trong lựa chọn, trùng lựa chọn, đặt tính sai.

## Liên quan
[[lop1]] · [[curriculum]] · [[games]] · [[routing]] · [[storage]] · [[practice-learn]]

## Chế độ dev (xem các dạng)
- `js/screens/dev.js`: chỉ bật khi URL có `?dev=1` (không lưu, mặc định tắt), `initDev()` gọi trong `js/app.js`, route `#/dev/<id>`.
- Lấy danh sách dạng từ `make.types` do `mix()` gắn; chương có `parts` thì nối dạng của từng phần.
- Không gọi `answer()`/không lưu sao. Bẫy: dạng không qua `mix()` sẽ chỉ hiện như 1 dạng.
