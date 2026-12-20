# Toán lớp 1

**Mục đích:** luyện Toán lớp 1 bám SGK *Toán 1 – Kết nối tri thức với cuộc sống* (2 tập, 41 bài / 10 chủ đề), câu hỏi sinh ngẫu nhiên, trắc nghiệm là chính, đọc đề bằng giọng nói.

**Cấu trúc:** chương = chủ đề SGK (id tiền tố `l1-`, tránh trùng lớp 3), phần (`parts`) = bài SGK. Môn `toan1` trong `js/curriculum.js`, nhóm Học kỳ 1 / Học kỳ 2.

| Chủ đề | id chương | Phần | Trạng thái |
|---|---|---|---|
| 1 Các số 0–10 | `l1-so-10` | dem, nhieu-it, so-sanh, may-va-may | ✅ |
| 2 Hình phẳng | `l1-hinh-phang` | (không chia phần) | ✅ |
| 3 Cộng trừ trong 10 | `l1-cong-tru-10` | cong, tru, bang | ✅ |
| 4 Hình khối, vị trí | `l1-hinh-khoi` | (không chia phần) | ✅ |
| 5 Ôn tập HK1 | `l1-on-hk1` | (trộn chương HK1) | ✅ |
| 6 Các số đến 100 | `l1-so-100` | hai-chu-so, so-sanh, bang-100 | ✅ |
| 7 Độ dài | `l1-do-dai` | (không chia phần) | ✅ |
| 8 Cộng trừ trong 100 | `l1-cong-tru-100` | cong, tru, luyen-tap | ✅ |
| 9 Giờ và lịch | `l1-gio-lich` | (không chia phần) | ✅ |
| 10 Ôn tập cuối năm | `l1-on-cuoi-nam` | (trộn mọi chương) | ✅ |

**File chính:**
- `js/topics/lop1-hk1.js`: chương học kỳ 1, xuất `LOP1_HK1` (đăng ký ở `js/topics/index.js`).
- `js/topics/lop1-draw.js`: hình SVG — `things(n, emoji, cross)` (đồ vật hàng 5, gạch chéo phần bớt), `twoGroups`, `pairRows` (ghép cặp), `twoRows` (hàng A/B), `dice(...n)`, `train(cars)` (toa `'?'` tô vàng), `sticks(a, b, hideB)`, `cards(list, cols)` (thẻ chạm, dạng `pick`),
  `flat(type, cx, cy, s, fill, cls)` (hình phẳng đứng thẳng: circle/square/tri/rect), `flatSvg`, `flatField(types)` (bãi hình chạm, data-k `i:type`, hình có class `vis` để đổi màu khi chọn), `shapeRow(items)` (dãy quy luật), `houses(list)` (nhà ghép để đếm hình), `row(emojis)` (hàng trái → phải), `table(top, under)`, `trafficLight()`.
  HK2: `tens(c, u, emoji)` (túi 10 + quả lẻ), `numGrid(start, hole)` (mảnh bảng số 3×4), `bars(lens, vertical)` (băng/cây A–D), `stripGrid(len)` (băng giấy trên ô 1 cm).
- `lop1-hk2.js` dùng lại helper export từ `lop1-hk1.js` (`L1`, `mix1`, `near`, `numQ`, `tf`, `sign`, `SIGNS`) và `ruler` (draw.js), `clock` (measure.js). Số đến 100 dùng `near100()` (lệch 1, 10, đảo chữ số).
- `lop1-pics.js` (hình theo tranh SGK): `tool(kind, x, y, w)` + `TOOLS` (đồ dùng học tập vẽ thật), `onRuler`, `toolRows(items, n)`, `estimate`, `pencilBox`, `diffStrips`, `standing`, `emojiPic`, `bundles`/`bundleRows` (que tính bó chục, gạch bớt), `pvTable`, `penguins` / `fishBowl` (chạm được, data-k = chỉ số), `beads`, `scene(bg, actors)` (tranh bài toán có thẻ số + khung ? ? ? = ?), `tagged(emoji, exprs)` (đồ vật mang phép tính, chạm được), `chain(start, ops, vals)`.
- Mọi dạng câu lớp 1 nên có hình (trừ dạng kéo sắp xếp). Bài toán có lời HK1 trả về `[đề, hình]`.
- Đặt tính lớp 1 sinh bằng `addPair`/`subPair` → luôn **không nhớ** (kiểm bằng node).

**Luồng/quy ước:**
- Chương có `read: true` → `quizScreen` (`js/screens/topic.js`) tự đọc đề `q.say ?? q.text` qua `sayMath` và thêm nút 🔊. Đề có ký hiệu khó đọc (dấu `?` giữa hai số, tên đồ vật bằng emoji) thì ghi `q.say`.
- `mix1()` bọc mọi dạng bằng `calc: []` → không hiện nút Đặt tính / Tính từng bước (số nhỏ, bé tính nhẩm).
- `near(ans, lo, hi)`: 4 lựa chọn số gần đáp án trong phạm vi (không ra 11, 12 khi đáp án 10).
- Dạng tự gọi lại chính nó khi số không hợp (`make.types[i]()`): điều kiện phải thoả được với xác suất cao để không lặp lâu.

**Kiểm thử:** chép `js/` sang thư mục tạm, đổi `.mjs`, giả `localStorage`/`window`, gọi mỗi `make.types` 3000 lần: không NaN, đáp án có trong lựa chọn, không trùng lựa chọn, số trong đề ≤ 10 (HK1), có `calc`.

- Ôn tập HK1: `make = mix([[chương.make, w], …])` — chế độ dev chỉ thấy mỗi chương là 1 "dạng".

**Bẫy:**
- Giọng đọc đề chỉ dùng Web Speech; iPad không có giọng `vi` thì chưa có file ghi sẵn cho câu dài ([[speech-sound]]).
- Câu trả lời không đi qua `answer()` của [[leitner]] (giống chương lớp 3).

## Liên quan
[[topics]] · [[curriculum]] · [[speech-sound]] · [[games]]
