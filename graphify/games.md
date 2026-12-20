# Trò chơi

File: `js/games/*.js`, `js/screens/games.js`.

## Danh sách (`js/games/index.js` → `GAMES`)
- 🎈 `balloon`: chơi tới khi hết mạng, 4 bóng bay lên nhanh dần; cờ `over` chống gọi kết thúc 2 lần.
- ⏱️ `sprint`: đếm 3-2-1, 60s, combo; sai → hiện đáp án, đưa phép lại hàng đợi.
- 🃏 `memory`: 6 cặp (đáp án khác nhau), thẻ lật 3D; điểm = max(10, 200 − (lượt−6)×10 − giây).
- 👾 `boss`: quái 10 HP (hạ xong → quái mới), chơi tới khi hết 3 mạng, thanh thời gian CSS, 4 lựa chọn; < 3s = chí mạng 2 sát thương. Điểm = quái × 100 + (đòn + chí mạng) × 5.
- 🏎️ `race`: chơi tới khi hết mạng; cổng 3 làn chạy xuống, chạm nửa/làn (hoặc phím ←→) để đổi làn; cổng chạm xe thì chấm theo làn hiện tại. Sai → mất 1 mạng, xe chậm lại, cổng đúng sáng lên. Điểm = 10 + thưởng nhanh (ms tính từ lần đổi làn cuối).
- 🐸 `frog`: chơi không giới hạn tới khi hết mạng. 4 lá sen (có đáp án) trôi ngang, chiều ngẫu nhiên; chạm lá đúng ở đâu cũng nhảy ngay tới lá đó, lá đang trong vòng sáng (`inReach`) thì +5 ⭐ "Nhảy đẹp" (`NICE`). Mỗi câu giới hạn `T` giây = thời gian lá trôi 1 vòng; `T` giảm 0,25s mỗi câu đúng (`jumps`). Đếm giờ: lá dưới chân ếch (`.base-pad`, biến CSS `--p`) chìm dần; đồng hồ `.fish-timer` (rộng 1,4 × lá, đặt cùng tâm lá dưới chân) là vòng trắng rút ngắn (conic `--left`, khoét giữa bằng `mask`), cá vàng `.fish` bơi ngược chiều kim đồng hồ ở đầu vòng (xoay `-a` để thẳng lưng, lật `scale` theo hướng bơi). >70% thì ếch run + 💧, cá bơi nhanh (`.fast`); hết giờ → cá nhảy quẫy nước 💦 (`.splash`), mất 1 tim, ếch rơi "tõm", hiện đáp án; trả lời đúng → cá lặn (`.dive`). Vòng sáng `.reach` không còn đếm giờ, chỉ báo vùng "Nhảy đẹp". Cá không ăn ếch (nguyên tắc nội dung). Chạm sai → mất 1 tim, lá đúng nhấp nháy. Chuỗi 5 câu đúng → +20 điểm. Hàng lá trang trí `.deco-lane` (không bấm được) trôi ngược chiều. Lá sen + ếch tròn dễ thương (dáng ngồi/nhảy đổi bằng `.leap`) vẽ SVG trong `frog.js`. "Máy quay": `leapTo()` dời ếch tới tâm lá (tâm lá = 60% chiều cao ếch), `.scene` trượt `(nx − fx) × W − dx, −dy` rồi `fx = nx`, với `nx` = chỗ ếch vừa đáp kẹp trong 0,25–0,75 (lá đúng có thể ở sát mép). Vòng sáng `rx` ngẫu nhiên 0,5/0,28/0,72 mỗi câu, ếch đứng ở `fx`.

## Độ khó (`level()` trong `common.js`, đặt ở [[parent]])
`state.settings.level`: `easy` / `normal` (mặc định) / `hard`, đọc lúc mở màn hình trò chơi.
- balloon: mạng 5/3/3; bóng bay hết màn hình 12/8/4s ở câu đầu.
- boss: 12/8/4 giây cho câu đầu.
- Cả 2: mỗi câu sau nhanh hơn 0,2s, nhanh nhất 2,4s.
- race, frog: mạng 5/3/3.
- race: cổng chạy xuống trong 8/5,5/3,5s, mỗi câu nhanh hơn 0,15s, nhanh nhất 2s.
- frog: thời gian mỗi câu 12/8/5s, ít nhất 5/3,5/2,5s.
- sprint: 90/60/45 giây. memory: 4/6/8 cặp.
- Kỷ lục không tách theo độ khó.

## Nguồn câu hỏi (`source.js`)
`source(key)`: key cửu chương (`'3'`, `'3m'`, `'mix'`) → phép tính + Leitner; key `t-<id>` → `topic.game()` của chương ([[topics]]).
Trả `{ draw(n), distractors(q, k), record(q, ok, ms), ask(q), reveal(q), isFact }`. Trò chơi không gọi `pick/poolFor/answer/distractors` trực tiếp nữa.
Bộ chọn `#/games/t-<id>` quay về `#/topic/<id>`. Lật thẻ: mặt chữ dài > 8 ký tự có class `long` (chữ nhỏ). Đua 60 giây: câu chương có class `.question.long`.

## Dùng chung (`common.js`)
- `backFor(key)` → `#/games/<key>`; `saveBest(gameId, key, score)` → `state.best`; `gameResult({...})` màn kết quả: Chơi lại / 🎲 Trò khác / Quay về.
- Bộ chọn `#/games/<key>`: nút 🎲 ngẫu nhiên + 6 thẻ có kỷ lục. `randomGame(except)`, `randomGameHash(key, except)`.
- Hộp quà `giftBag()` (race, frog): cứ 5–7 câu gắn 🎁 lên đáp án đúng, trả lời đúng mới nhận. Quà: 🐢 5 câu chạy chậm như lúc đầu, 🛡️ đỡ 1 lần sai, ❤️ +1 tim (chỉ khi thiếu), ⭐ x2 điểm 5 câu. Mỗi câu gọi `bag.start()` (→ `{gift, slow}`), điểm qua `bag.points()`, sai thì `bag.hit()` trước khi trừ tim, `bag.open(box, lives, max)` trả id quà; `giftPop()` hiện bảng thông báo.
- `index.js` không import màn hình game (tránh vòng lặp import).

## Thêm trò mới
1. `js/games/<id>.js` export `<id>Screen(key)`, dùng `onLeave` cho timer ([[routing]]), `answer()` ([[leitner]]), `common.js`.
2. Thêm vào `GAMES`, `routes` trong `js/app.js`, `FILES` + tăng `VERSION` trong `sw.js` ([[pwa-deploy]]).
3. Tuỳ chọn: sticker kỷ lục trong [[rewards]].

## Bẫy đã gặp
- Ếch canh giữa bằng `translate: -50%` sẽ bị ghi đè khi nhảy (`style.translate`) → lệch nửa thân; dùng `margin-left` âm để canh giữa.
- Keyframe dùng `transform` đè transform inline của bóng → dùng opacity + `scale`.
- Animation trên `.card-flip.matched` đè `rotateY` → đã bỏ.

## Liên quan
- [[index]] · [[rewards]] · [[speech-sound]]
