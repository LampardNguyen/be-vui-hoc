// Toán lớp 1 – học kỳ 2 (SGK Kết nối tri thức, tập 2): số đến 100, độ dài, cộng trừ không nhớ trong 100, giờ và lịch, ôn tập.
import { rnd, pickOne, shuffle, mix, gq } from './util.js';
import { balance } from './draw.js';
import { clock } from './measure.js';
import { numberToWords } from '../speech.js';
import { train, cards, tens, numGrid, bars, stripGrid } from './lop1-draw.js';
import { TOOLS, onRuler, toolRows, estimate, pencilBox, diffStrips, standing, bundles, bundleRows, pvTable, penguins, beads, fishBowl, scene, tagged, chain } from './lop1-pics.js';
import { L1, mix1, near, numQ, tf, sign, SIGNS, so10, congTru10 } from './lop1-hk1.js';

const signWord = { '>': 'lớn hơn', '<': 'bé hơn', '=': 'bằng' };

// 4 lựa chọn số gần đáp án trong phạm vi 100: lệch 1, lệch 10, đảo chữ số.
function near100(ans, lo = 0, hi = 100) {
  const set = new Set([ans]), rev = ans >= 10 && ans < 100 ? (ans % 10) * 10 + Math.floor(ans / 10) : -1;
  for (const v of shuffle([ans + 1, ans - 1, ans + 10, ans - 10, rev, ans + 2, ans - 2, ans + 11, ans - 11])) {
    if (set.size === 4) break;
    if (v >= lo && v <= hi && v !== ans) set.add(v);
  }
  for (let v = lo; set.size < 4; v++) set.add(v);
  return shuffle([...set]).map(String);
}
const numQ100 = (q, ans, lo, hi) => ({ ...q, choices: near100(ans, lo, hi), answer: String(ans) });

// ========== Chủ đề 6: Các số đến 100 ==========
const distinct = (k, lo, hi) => { const s = new Set(); while (s.size < k) s.add(rnd(lo, hi)); return [...s]; };
const soHaiChuSo = {
  id: 'hai-chu-so', title: 'Số có hai chữ số', emoji: '🍅',
  tips: ['10 đơn vị = 1 chục.', '45 gồm 4 chục và 5 đơn vị.', 'Đọc số: 21 hai mươi mốt, 24 hai mươi tư, 25 hai mươi lăm.'],
  make: mix1([
    [() => {   // Túi chục + quả lẻ (SGK tr.9–10)
      const c = rnd(1, 9), u = rnd(0, 9), n = c * 10 + u;
      return numQ100({ text: 'Mỗi túi có 10 quả cà chua. Có tất cả mấy quả cà chua?', svg: tens(c, u), explain: `${c} túi là ${c} chục, thêm ${u} quả: ${n} quả.` }, n, 10, 99);
    }, 2],
    [() => {   // Bó que tính (SGK tr.12)
      const c = rnd(1, 9), u = rnd(0, 9), n = c * 10 + u;
      return numQ100({ text: 'Mỗi bó có 10 que tính. Có tất cả bao nhiêu que tính?', svg: bundles(c, u), explain: `${c} bó là ${c} chục, thêm ${u} que lẻ: ${n} que tính.` }, n, 10, 99);
    }, 2],
    [() => {   // n gồm ? chục ? đơn vị, nhìn que tính
      const n = rnd(11, 99), c = Math.floor(n / 10), u = n % 10, askC = Math.random() < 0.5;
      return numQ({ text: askC ? `${n} gồm ? chục và ${u} đơn vị` : `${n} gồm ${c} chục và ? đơn vị`, say: askC ? `${n} gồm mấy chục và ${u} đơn vị?` : `${n} gồm ${c} chục và mấy đơn vị?`, svg: bundles(c, u), explain: `${c} bó chục và ${u} que lẻ: ${n} gồm ${c} chục và ${u} đơn vị.` }, askC ? c : u, 0, 9);
    }, 2],
    [() => {   // Bảng Chục | Đơn vị → số
      const c = rnd(1, 9), u = rnd(0, 9);
      return numQ100({ text: 'Số gồm mấy chục, mấy đơn vị như trong bảng. Đó là số nào?', svg: pvTable(c, u), explain: `${c} chục và ${u} đơn vị là ${c * 10 + u}.` }, c * 10 + u, 10, 99);
    }, 1],
    [() => {   // Đọc số trên chim cánh cụt (SGK tr.11)
      const n = rnd(11, 99), others = near100(n, 10, 99).map(Number).filter((v) => v !== n).slice(0, 3);
      return { text: 'Số trên chú chim cánh cụt đọc là gì?', svg: penguins([n], false), choices: shuffle([n, ...others]).map(numberToWords), answer: numberToWords(n), explain: `${n} đọc là "${numberToWords(n)}".` };
    }, 1],
    [() => {   // Chạm chim cánh cụt mang số (SGK tr.13)
      const nums = distinct(4, 11, 99), k = rnd(0, 3), n = nums[k];
      return { kind: 'pick', text: `Chạm vào chú chim cánh cụt mang số "${numberToWords(n)}"`, svg: penguins(nums), pick: { multi: false, correct: [k] }, answer: String(n), explain: `"${numberToWords(n)}" viết là ${n}.` };
    }, 1],
    [() => {   // Dãy số đếm thêm 1, 2, 5, 10 (SGK tr.8, 11)
      const step = pickOne([1, 1, 2, 5, 10]), len = 5, start = rnd(step === 10 ? 0 : 10, 99 - step * (len - 1));
      const base = step === 5 || step === 10 ? start - (start % step) : start;
      const nums = Array.from({ length: len }, (_, i) => base + i * step), k = rnd(1, len - 1), cells = nums.map((v, i) => (i === k ? '?' : String(v)));
      const pic = Math.random() < 0.5;
      return numQ100({ text: pic ? 'Số nào còn thiếu trên chuỗi hạt?' : 'Số nào còn thiếu trên toa tàu?', svg: pic ? beads(cells) : train(cells), explain: `Đếm thêm ${step}: ${nums.join(', ')}.` }, nums[k], 0, 100);
    }, 2],
  ]),
};

const soSanh100 = {
  id: 'so-sanh', title: 'So sánh số có hai chữ số', emoji: '⚖️',
  tips: ['So sánh số chục trước: số nào nhiều chục hơn thì lớn hơn.', 'Số chục bằng nhau thì so sánh số đơn vị.', '42 > 25 vì 4 chục nhiều hơn 2 chục.'],
  make: mix1([
    [() => {   // Dấu, có que tính hai số
      const a = rnd(10, 99), b = Math.random() < 0.15 ? a : Math.random() < 0.5 ? Math.floor(a / 10) * 10 + rnd(0, 9) : rnd(10, 99), s = sign(a, b);
      return { text: `${a} ? ${b}`, say: `Chọn dấu đúng: so sánh ${a} và ${b}`, svg: bundleRows([a, b], [a, b]), choices: SIGNS, answer: s, show: `${a} ${s} ${b}`, explain: Math.floor(a / 10) === Math.floor(b / 10) ? `Cùng ${Math.floor(a / 10)} chục, so đơn vị: ${a} ${signWord[s]} ${b}.` : `So số chục: ${a} ${signWord[s]} ${b}.` };
    }, 3],
    [() => {   // Chạm chim cánh cụt mang số lớn nhất / bé nhất
      const nums = distinct(4, 10, 99), big = Math.random() < 0.5, ans = big ? Math.max(...nums) : Math.min(...nums);
      return { kind: 'pick', text: `Chạm vào chú chim cánh cụt mang số ${big ? 'lớn nhất' : 'bé nhất'}`, svg: penguins(nums), pick: { multi: false, correct: [nums.indexOf(ans)] }, answer: String(ans), explain: `Số ${big ? 'lớn nhất' : 'bé nhất'} là ${ans}.` };
    }, 2],
    [() => {   // Sắp xếp
      const items = distinct(4, 10, 99), asc = Math.random() < 0.6;
      return { kind: 'order', text: `Xếp các số theo thứ tự từ ${asc ? 'bé đến lớn' : 'lớn đến bé'}`, order: { items, asc }, answer: [...items].sort((x, y) => (asc ? x - y : y - x)).join(', ') };
    }, 2],
    [() => {   // Chạm bong bóng trong bể cá có số lớn / bé hơn k
      const k = rnd(30, 70), more = Math.random() < 0.5, list = distinct(8, 10, 99);
      const correct = list.map((v, i) => ((more ? v > k : v < k) ? i : -1)).filter((i) => i >= 0);
      if (!correct.length || correct.length === list.length) return soSanh100.make.types[3]();
      return { kind: 'pick', text: `Chạm vào tất cả các số ${more ? 'lớn hơn' : 'bé hơn'} ${k} trong bể cá`, svg: fishBowl(list), pick: { multi: true, correct }, answer: correct.map((i) => list[i]).join(', '), explain: `Các số ${more ? 'lớn hơn' : 'bé hơn'} ${k}: ${correct.map((i) => list[i]).join(', ')}.` };
    }, 1],
  ]),
};

const bang100 = {
  id: 'bang-100', title: 'Bảng các số từ 1 đến 100', emoji: '💯',
  tips: ['Trong bảng số, đi sang phải 1 ô thì thêm 1, đi xuống 1 ô thì thêm 10.', 'Số liền sau thì thêm 1, số liền trước thì bớt 1.', 'Số tròn chục: 10, 20, 30… 90.'],
  make: mix1([
    [() => {   // Mảnh bảng số
      const r = rnd(0, 6), c = rnd(0, 6), start = r * 10 + c + 1, hole = start + rnd(0, 2) * 10 + rnd(0, 3);
      return numQ100({ text: 'Số nào bị che trong mảnh bảng số?', svg: numGrid(start, hole), explain: `Sang phải thêm 1, xuống dưới thêm 10: ô đó là ${hole}.` }, hole, 1, 100);
    }, 3],
    [() => {   // Liền trước / liền sau trên chuỗi hạt
      const n = rnd(11, 98), after = Math.random() < 0.5, ans = after ? n + 1 : n - 1;
      return numQ100({ text: `Số liền ${after ? 'sau' : 'trước'} của ${n} là số nào?`, svg: beads(after ? [String(n - 1), String(n), '?'] : ['?', String(n), String(n + 1)]), explain: `Liền ${after ? 'sau' : 'trước'} ${n} là ${ans}.` }, ans, 0, 100);
    }, 2],
    [() => {   // Lập số từ thẻ
      const d = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), big = Math.random() < 0.5, s = [...d].sort((x, y) => y - x);
      const ans = big ? s[0] * 10 + s[1] : s[2] * 10 + s[1];
      return numQ100({ text: `Từ ba thẻ số, lập số có hai chữ số ${big ? 'lớn nhất' : 'bé nhất'}.`, svg: cards(d, 3), explain: big ? `Chữ số lớn nhất ${s[0]} làm hàng chục, rồi đến ${s[1]}: ${ans}.` : `Chữ số bé nhất ${s[2]} làm hàng chục, rồi đến ${s[1]}: ${ans}.` }, ans, 10, 99);
    }, 2],
    [() => {   // Số tròn chục trong bể cá (SGK tr.13)
      const round = shuffle([10, 20, 30, 40, 50, 60, 70, 80, 90]).slice(0, rnd(2, 3));
      const items = shuffle([...round, ...distinct(8, 11, 99).filter((v) => v % 10).slice(0, 8 - round.length)]);
      if (items.length < 8) return bang100.make.types[3]();
      const correct = items.map((v, i) => (v % 10 === 0 ? i : -1)).filter((i) => i >= 0);
      return { kind: 'pick', text: 'Chạm vào tất cả các số tròn chục trong bể cá', svg: fishBowl(items), pick: { multi: true, correct }, answer: correct.map((i) => items[i]).join(', '), explain: 'Số tròn chục có chữ số 0 ở hàng đơn vị.' };
    }, 1],
  ]),
};

const PARTS_6 = [soHaiChuSo, soSanh100, bang100];
const so100 = {
  id: 'l1-so-100', title: 'Các số đến 100', emoji: '💯', read: true,
  tips: ['10 đơn vị = 1 chục; 10 chục = 100.', 'Số có hai chữ số: chữ số bên trái là chục, bên phải là đơn vị.', 'So sánh: số chục trước, đơn vị sau.'],
  parts: PARTS_6,
  make: mix(PARTS_6.map((p) => [p.make, 1])),
  game() {
    const c = rnd(1, 9), u = rnd(0, 9), k = rnd(0, 1);
    if (k) return gq(`${c} chục ${u} đơn vị`, c * 10 + u, [1, 10], `${c} chục và ${u} đơn vị = ?`, `${c} chục ${u} đơn vị = ${c * 10 + u}`);
    const n = rnd(10, 98);
    return gq(`Liền sau ${n}`, n + 1, [1, 10], `Số liền sau ${n} là ?`, `Sau ${n} là ${n + 1}`);
  },
};

// ========== Chủ đề 7: Độ dài và đo độ dài (SGK tập 2 tr.30–43) ==========
const MEASURE = [['eraser', 2, 4], ['crayon', 5, 8], ['pencil', 6, 12], ['pen', 8, 12], ['brush', 9, 12], ['ruler', 10, 12]];
// Ước lượng (Bài 27, tr.36): độ dài thật và một số đo không hợp lý.
const ESTIMATE = [['pen', '12 cm', '35 cm'], ['eraser', '4 cm', '3 gang tay'], ['crayon', '8 cm', '20 cm'], ['case', '25 cm', '5 gang tay'],
  ['pencil', '15 cm', '40 cm'], ['ruler', '20 cm', '60 cm'], ['toothbrush', '18 cm', '4 cm'], ['brush', '20 cm', '2 cm']];
const cmChoices = (L, lo, hi) => near(L, lo, hi).map((v) => `${v} cm`);
const doDai = {
  id: 'l1-do-dai', title: 'Độ dài và đo độ dài', emoji: '📏', read: true,
  tips: ['Đặt một đầu đồ vật trùng vạch 0 của thước rồi đọc số ở đầu kia.', 'Xăng-ti-mét viết tắt là cm.', 'Có thể ước lượng bằng gang tay, sải tay, bước chân.'],
  make: mix1([
    [() => {   // Đồ vật nào dài hơn (tr.40)
      const [k1, k2] = shuffle(['pencil', 'crayon', 'pen', 'eraser', 'brush', 'toothbrush', 'screwdriver']).slice(0, 2), a = rnd(4, 12), b = a + pickOne([-3, -2, 2, 3]), longer = Math.random() < 0.5;
      const ans = (longer ? a > b : a < b) ? TOOLS[k1] : TOOLS[k2];
      return { text: `Đồ vật nào ${longer ? 'dài hơn' : 'ngắn hơn'}?`, svg: toolRows([{ kind: k1, cm: a, name: '' }, { kind: k2, cm: b, name: '' }]), choices: [TOOLS[k1], TOOLS[k2]], answer: ans, explain: `Hai đồ vật thẳng đầu bên trái, ${ans.toLowerCase()} ${longer ? 'thò ra dài hơn' : 'ngắn hơn'}.` };
    }, 2],
    [() => {   // Bút chì nào dài nhất / ngắn nhất (tr.43)
      const n = rnd(3, 5), lens = shuffle([4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, n), most = Math.random() < 0.5;
      const v = most ? Math.max(...lens) : Math.min(...lens), name = `Bút ${'ABCDE'[lens.indexOf(v)]}`;
      return { text: `Bút chì nào ${most ? 'dài nhất' : 'ngắn nhất'}?`, svg: toolRows(lens.map((cm) => ({ kind: 'pencil', cm }))), choices: [...'ABCDE'.slice(0, n)].map((c) => `Bút ${c}`), answer: name, explain: `Các bút thẳng đầu bên trái: ${name} ${most ? 'dài nhất' : 'ngắn nhất'}.` };
    }, 2],
    [() => {   // Đo bằng thước (tr.34–35)
      const [kind, lo, hi] = pickOne(MEASURE), L = rnd(lo, hi);
      return { text: `${TOOLS[kind]} dài mấy xăng-ti-mét?`, svg: onRuler(kind, L), choices: cmChoices(L, 1, 12), answer: `${L} cm`, explain: `Đầu bên trái ở vạch 0, đầu bên phải ở vạch ${L}: dài ${L} cm.` };
    }, 3],
    [() => {   // Bút chì nào dài hơn k cm (tr.39)
      const k = rnd(6, 9), win = rnd(k + 2, 13), others = shuffle([...Array(k - 2)].map((_, i) => i + 3)).slice(0, 2), lens = shuffle([win, ...others]);
      const name = `Bút ${'ABC'[lens.indexOf(win)]}`;
      return { text: `Bút chì nào dài hơn ${k} cm?`, svg: toolRows(lens.map((cm) => ({ kind: 'pencil', cm })), 14), choices: ['Bút A', 'Bút B', 'Bút C'], answer: name, explain: `Đọc trên thước: ${lens.map((cm, i) => `bút ${'ABC'[i]} dài ${cm} cm`).join(', ')}.` };
    }, 2],
    [() => {   // Băng giấy trên lưới ô 1 cm (tr.35)
      const L = rnd(2, 9);
      return { text: 'Mỗi ô vuông cạnh 1 cm. Băng giấy dài mấy xăng-ti-mét?', svg: stripGrid(L), choices: cmChoices(L, 1, 10), answer: `${L} cm`, explain: `Băng giấy dài ${L} ô vuông: ${L} cm.` };
    }, 1],
    [() => {   // Ước lượng độ dài trong thực tế (Bài 27, tr.36)
      const [kind, ok, bad] = pickOne(ESTIMATE);
      return { text: `${TOOLS[kind]} trong thực tế dài khoảng bao nhiêu?`, svg: estimate(kind), choices: shuffle([ok, bad]), answer: ok, explain: `${TOOLS[kind]} dài khoảng ${ok}.` };
    }, 1],
    [() => {   // Đồ vật nào cho vào được hộp bút (tr.41)
      const boxCm = rnd(12, 16), fit = pickOne([['eraser', rnd(3, 4)], ['crayon', rnd(7, 9)], ['pencil', boxCm - rnd(2, 4)]]);
      const items = shuffle([fit, ...shuffle([['ruler', 20], ['toothbrush', 18], ['brush', 19], ['screwdriver', 22]]).slice(0, 2)]).map(([kind, cm]) => ({ kind, cm }));
      return { text: `Hộp bút dài ${boxCm} cm. Đồ vật nào cho được vào trong hộp bút?`, svg: pencilBox(boxCm, items), choices: items.map((it) => TOOLS[it.kind]), answer: TOOLS[fit[0]], explain: `${TOOLS[fit[0]]} dài ${fit[1]} cm, ngắn hơn ${boxCm} cm nên cho vừa hộp.` };
    }, 1],
    [() => {   // Hơn kém mấy cm, có hình hai băng giấy
      const a = rnd(5, 20), b = rnd(2, a - 1), [ca, cb] = shuffle(['xanh', 'đỏ', 'vàng']).slice(0, 2);
      return { text: `Băng ${ca} dài ${a} cm, băng ${cb} dài ${b} cm. Băng ${ca} dài hơn băng ${cb} mấy xăng-ti-mét?`, svg: diffStrips(a, b, ca, cb), choices: cmChoices(a - b, 1, 20), answer: `${a - b} cm`, explain: `Phần dài hơn: ${a} − ${b} = ${a - b} (cm).` };
    }, 1],
    [() => {   // Cao nhất / thấp nhất (tr.40, 62)
      if (Math.random() < 0.4) {
        const lens = shuffle([4, 5, 6, 7, 8, 9]).slice(0, 4), most = Math.random() < 0.5, v = most ? Math.max(...lens) : Math.min(...lens), name = 'ABCD'[lens.indexOf(v)];
        return { text: `Cây nào ${most ? 'cao nhất' : 'thấp nhất'}?`, svg: bars(lens, true), choices: [...'ABCD'].map((c) => `Cây ${c}`), answer: `Cây ${name}`, explain: `Cây ${name} ${most ? 'cao nhất' : 'thấp nhất'}.` };
      }
      const hs = distinct(3, 85, 99), most = Math.random() < 0.5, v = most ? Math.max(...hs) : Math.min(...hs), name = 'ABC'[hs.indexOf(v)], who = 'Bạn';
      return { text: `${who} nào ${most ? 'cao nhất' : 'thấp nhất'}?`, svg: standing(hs.map((cm) => ({ e: pickOne(['🧍', '🧍‍♀️']), cm }))), choices: [...'ABC'].map((c) => `${who} ${c}`), answer: `${who} ${name}`, explain: `So số đo: ${hs.map((cm, i) => `${'ABC'[i]} ${cm} cm`).join(', ')} → ${who.toLowerCase()} ${name} ${most ? 'cao nhất' : 'thấp nhất'}.` };
    }, 1],
  ]),
  game() { const a = rnd(2, 40), b = rnd(1, 9 - (a % 10)); return gq(`${a} cm + ${b} cm`, a + b, [1, 10], `${a} cm + ${b} cm = ? cm`, `${a} cm + ${b} cm = ${a + b} cm`); },
};

// ========== Chủ đề 8: Phép cộng, phép trừ (không nhớ) trong phạm vi 100 ==========
// Cộng không nhớ: mỗi hàng cộng không quá 9. Trừ không nhớ: mỗi hàng số bị trừ không nhỏ hơn số trừ.
function addPair(twoDigitB) {
  const a1 = rnd(1, 8), a0 = rnd(0, 8), b1 = twoDigitB ? rnd(1, 9 - a1) : 0, b0 = rnd(twoDigitB ? 0 : 1, 9 - a0);
  return [a1 * 10 + a0, b1 * 10 + b0];
}
function subPair(twoDigitB) {
  const a1 = rnd(twoDigitB ? 2 : 1, 9), a0 = rnd(twoDigitB ? 0 : 1, 9), b1 = twoDigitB ? rnd(1, a1) : 0, b0 = rnd(twoDigitB ? 0 : 1, a0);
  return [a1 * 10 + a0, b1 * 10 + b0];
}
// Bài toán có lời kèm tranh (SGK tr.46, 49, 57, 61, 66).
const ADD_STORY = [
  (a, b) => [`Bạn Mai gấp được ${a} chiếc thuyền giấy, em Mi gấp được ${b} chiếc. Cả hai chị em gấp được bao nhiêu chiếc thuyền?`, scene('lake', [{ e: '👧', tag: `Mai: ${a} chiếc` }, { e: '⛵', size: 46 }, { e: '👧🏻', tag: `Mi: ${b} chiếc` }])],
  (a, b) => [`Một cây có ${a} quả cà chua, cây kia có ${b} quả. Cả hai cây có bao nhiêu quả cà chua?`, scene('garden', [{ e: '🍅', tag: `${a} quả` }, { e: '🤖', size: 44 }, { e: '🍅', tag: `${b} quả` }])],
  (a, b) => [`Đoàn tàu A có ${a} toa, đoàn tàu B có ${b} toa. Cả hai đoàn tàu có bao nhiêu toa?`, scene('yard', [{ e: '🚂', tag: `Tàu A: ${a} toa` }, { e: '🚃', tag: `Tàu B: ${b} toa` }])],
  (a, b) => [`Trên lá sen có ${a} chú ếch, có thêm ${b} chú ếch nhảy lên. Trên lá sen có tất cả bao nhiêu chú ếch?`, scene('lake', [{ e: '🐸', tag: `${a} chú` }, { e: '🪷', size: 46 }, { e: '🐸', tag: `thêm ${b} chú` }])],
];
const SUB_STORY = [
  (a, b) => [`Cây dừa có ${a} quả, các bạn hái xuống ${b} quả. Trên cây còn lại bao nhiêu quả dừa?`, scene('garden', [{ e: '🌴', tag: `${a} quả`, size: 70 }, { e: '🧒', tag: `hái ${b} quả` }, { e: '🥥', size: 40 }])],
  (a, b) => [`Đống gạch có ${a} viên, Rô-bốt lấy đi ${b} viên để xây tường. Đống gạch còn lại bao nhiêu viên?`, scene('yard', [{ e: '🧱', tag: `${a} viên`, size: 64 }, { e: '🤖', tag: `lấy ${b} viên` }])],
  (a, b) => [`Nam có ${a} viên bi, Nam cho Việt ${b} viên. Nam còn lại bao nhiêu viên bi?`, scene('yard', [{ e: '👦', tag: `Nam: ${a} viên` }, { e: '🔵', size: 34 }, { e: '🧒', tag: `cho ${b} viên` }])],
  (a, b) => [`Trên cây thị có ${a} quả. Gió lay làm rụng ${b} quả. Trên cây còn lại bao nhiêu quả thị?`, scene('garden', [{ e: '🌳', tag: `${a} quả`, size: 70 }, { e: '🍃', tag: `rụng ${b} quả`, size: 40 }])],
];
const story = (list, [a, b], op) => { const [text, svg] = pickOne(list)(a, b), v = op === '+' ? a + b : a - b; return numQ100({ text, svg, explain: `${a} ${op === '+' ? '+' : '−'} ${b} = ${v}.` }, v); };
const col = (op, [a, b]) => ({ kind: 'column', text: 'Đặt tính rồi tính ✍️', say: `Đặt tính rồi tính: ${a} ${op === '+' ? 'cộng' : 'trừ'} ${b}`, col: { op, a, b }, show: op === '+' ? a + b : a - b, answer: String(op === '+' ? a + b : a - b) });
const FOOD = ['🌽', '🌾', '🥬', '🍌', '🐛', '🥕'];
const ANIMAL = [['🐄', 'con bò'], ['🐘', 'con voi'], ['🐓', 'con gà'], ['🐒', 'con khỉ'], ['🐰', 'con thỏ']];

const cong100 = {
  id: 'cong', title: 'Phép cộng (không nhớ)', emoji: '➕',
  tips: ['Đặt tính: viết các số thẳng cột, đơn vị thẳng đơn vị, chục thẳng chục.', 'Tính từ phải sang trái: cộng đơn vị trước, chục sau.', 'Cộng nhẩm số tròn chục: 3 chục + 4 chục = 7 chục.'],
  make: mix([
    [() => col('+', addPair(false)), 2],
    [() => col('+', addPair(true)), 2],
    [L1(() => { const a = rnd(1, 8), b = rnd(1, 9 - a); return numQ100({ text: `Tính nhẩm: ${a * 10} + ${b * 10} = ?`, svg: bundleRows([a * 10, b * 10], ['', '+']), explain: `${a} chục + ${b} chục = ${a + b} chục: ${(a + b) * 10}.` }, (a + b) * 10, 10, 100); }), 2],
    [L1(() => story(ADD_STORY, addPair(Math.random() < 0.5), '+')), 3],
    [L1(() => {   // Tìm thức ăn cho con vật (tr.45)
      const [a, b] = addPair(Math.random() < 0.5), [e, name] = pickOne(ANIMAL), vals = near100(a + b, 10, 99), foods = shuffle(FOOD).slice(0, 4);
      return { text: `Tính rồi tìm thức ăn cho ${name}: ${a} + ${b} = ?`, svg: tagged(e, [`${a} + ${b}`], false), choices: vals.map((v, i) => `${foods[i]} ${v}`), answer: `${foods[vals.indexOf(String(a + b))]} ${a + b}`, explain: `${a} + ${b} = ${a + b}.` };
    }), 1],
    [L1(() => {   // Trực thăng đậu ở bãi nào (tr.49)
      const [a, b] = addPair(true);
      return { ...numQ100({ text: `Trực thăng đậu ở bãi có số bằng kết quả phép tính. Trực thăng đậu ở bãi số mấy?`, svg: tagged('🚁', [`${a} + ${b}`], false), explain: `${a} + ${b} = ${a + b}.` }, a + b), choices: near100(a + b, 10, 99).map((v) => `🅷 ${v}`), answer: `🅷 ${a + b}` };
    }), 1],
  ]),
};
const tru100 = {
  id: 'tru', title: 'Phép trừ (không nhớ)', emoji: '➖',
  tips: ['Đặt tính thẳng cột rồi trừ từ phải sang trái.', 'Trừ đơn vị trước, trừ chục sau.', 'Trừ nhẩm số tròn chục: 6 chục − 2 chục = 4 chục.'],
  make: mix([
    [() => col('-', subPair(false)), 2],
    [() => col('-', subPair(true)), 2],
    [L1(() => { const a = rnd(2, 9), b = rnd(1, a); return numQ100({ text: `Tính nhẩm: ${a * 10} − ${b * 10} = ?`, svg: bundles(a, 0, b), explain: `${a} chục − ${b} chục = ${a - b} chục: ${(a - b) * 10}.` }, (a - b) * 10, 0, 90); }), 2],
    [L1(() => { const [a, b] = subPair(false); return numQ100({ text: `${a} − ${b} = ?`, svg: bundles(Math.floor(a / 10), a % 10, 0, b), explain: `Bớt ${b} que lẻ: ${a} − ${b} = ${a - b}.` }, a - b); }), 1],
    [L1(() => story(SUB_STORY, subPair(Math.random() < 0.5), '-')), 3],
  ]),
};
const exprAny = () => { const add = Math.random() < 0.5, [a, b] = add ? addPair(Math.random() < 0.6) : subPair(Math.random() < 0.6); return add ? [`${a} + ${b}`, a + b] : [`${a} − ${b}`, a - b]; };
const luyen100 = {
  id: 'luyen-tap', title: 'Luyện tập chung', emoji: '🧩',
  tips: ['Tính lần lượt từ trái sang phải: 59 − 2 − 4 = 57 − 4 = 53.', 'Tìm chữ số còn thiếu: thử tính từng hàng.', 'So sánh: tính kết quả trước rồi mới so sánh.'],
  make: mix([
    [L1(() => {   // Chuỗi tính qua các bạn rô-bốt (tr.56, 61, 66)
      const add = Math.random() < 0.5, [a, b] = add ? addPair(true) : subPair(true), op1 = add ? '+' : '−', m = add ? a + b : a - b, u = m % 10;
      const op2 = u === 0 || (u < 9 && Math.random() < 0.5) ? '+' : '−', c = op2 === '+' ? rnd(1, 9 - u) : rnd(1, u);
      const r = op2 === '+' ? m + c : m - c;
      return numQ100({ text: 'Số nào thích hợp ở ô cuối cùng?', svg: chain(a, [`${op1} ${b}`, `${op2} ${c}`], ['?', '?'], pickOne(['🤖', '☁️', '🐸'])), explain: `${a} ${op1} ${b} = ${m}, ${m} ${op2} ${c} = ${r}.` }, r);
    }), 2],
    [L1(() => {   // Chữ số còn thiếu
      const [a, b] = addPair(true), s = a + b, hideTens = Math.random() < 0.5, d = hideTens ? Math.floor(a / 10) : a % 10;
      const shown = hideTens ? `?${a % 10}` : `${Math.floor(a / 10)}?`;
      return numQ({ text: `${shown} + ${b} = ${s}. Chữ số còn thiếu là mấy?`, say: `Số ${hideTens ? `mấy ${a % 10}` : `${Math.floor(a / 10)} mấy`} cộng ${b} bằng ${s}. Chữ số còn thiếu là mấy?`, svg: pvTable(hideTens ? '?' : Math.floor(a / 10), hideTens ? a % 10 : '?'), calc: [], explain: `${a} + ${b} = ${s}.` }, d, 0, 9);
    }), 2],
    [L1(() => {   // Cân thăng bằng
      const [a, b] = addPair(true);
      return numQ100({ text: `Hai bên cân thăng bằng ⚖️. Túi 🎒 bên trái có bao nhiêu quả thông?`, svg: balance('🎒 ?', `${a} + ${b}`), explain: `Cân thăng bằng nên túi có ${a} + ${b} = ${a + b} (quả).` }, a + b);
    }), 1],
    [L1(() => {   // So sánh phép tính với số trên cân
      const [t, v] = exprAny(), n = Math.max(0, Math.min(99, v + pickOne([0, 1, -1, 10, -10]))), s = sign(v, n);
      return { text: `${t} ? ${n}`, say: `Chọn dấu đúng: so sánh ${t} với ${n}`, svg: balance(t, n), tilt: v > n ? -1 : v < n ? 1 : 0, choices: SIGNS, answer: s, show: `${t} ${s} ${n}`, explain: `${t} = ${v}, mà ${v} ${signWord[s]} ${n}.` };
    }), 2],
    [L1(() => {   // Đồ vật mang phép tính có kết quả lớn nhất (tr.56, 59, 62)
      const ops = [exprAny(), exprAny(), exprAny()];
      if (new Set(ops.map((o) => o[1])).size < 3) return luyen100.make.types[4]();
      const [e, thing] = pickOne([['🪁', 'cánh diều'], ['🍉', 'quả dưa'], ['🍄', 'cây nấm'], ['🎈', 'quả bóng']]), big = Math.random() < 0.6;
      const best = ops.reduce((x, y) => ((big ? y[1] > x[1] : y[1] < x[1]) ? y : x));
      return { kind: 'pick', text: `Chạm vào ${thing} ghi phép tính có kết quả ${big ? 'lớn nhất' : 'bé nhất'}`, svg: tagged(e, ops.map((o) => o[0])), pick: { multi: false, correct: [ops.indexOf(best)] }, answer: best[0], explain: ops.map((o) => `${o[0]} = ${o[1]}`).join(', ') + '.' };
    }), 2],
  ]),
};
const PARTS_8 = [cong100, tru100, luyen100];
const congTru100 = {
  id: 'l1-cong-tru-100', title: 'Cộng, trừ trong phạm vi 100', emoji: '🧮', read: true,
  tips: ['Đặt tính thẳng cột, tính từ phải sang trái.', 'Phép cộng, trừ không nhớ: tính đơn vị với đơn vị, chục với chục.', 'Bài toán: gộp, thêm → cộng; bớt, còn lại → trừ.'],
  parts: PARTS_8,
  make: mix(PARTS_8.map((p) => [p.make, 1])),
  game() {
    if (Math.random() < 0.5) { const [a, b] = addPair(Math.random() < 0.5); return gq(`${a} + ${b}`, a + b, [1, 10]); }
    const [a, b] = subPair(Math.random() < 0.5);
    return gq(`${a} − ${b}`, a - b, [1, 10]);
  },
};

// ========== Chủ đề 9: Thời gian, giờ và lịch ==========
const DAYS = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
const ACTS = [['🌅', 'thức dậy', [6], 'sáng'], ['🎒', 'đi học', [7], 'sáng'], ['🍚', 'ăn trưa', [11], 'trưa'], ['⚽', 'đá bóng', [4, 5], 'chiều'], ['🍲', 'ăn tối', [7], 'tối'], ['🛏️', 'đi ngủ', [9], 'tối']];
const gioLich = {
  id: 'l1-gio-lich', title: 'Giờ và lịch', emoji: '🕐', read: true,
  tips: ['Kim dài chỉ số 12, kim ngắn chỉ số mấy thì đồng hồ chỉ mấy giờ.', 'Một tuần có 7 ngày: Thứ Hai, Thứ Ba, Thứ Tư, Thứ Năm, Thứ Sáu, Thứ Bảy, Chủ nhật.', 'Hôm qua – hôm nay – ngày mai.'],
  make: mix1([
    [() => {   // Đồng hồ chỉ mấy giờ
      const h = rnd(1, 12);
      return { text: 'Đồng hồ chỉ mấy giờ?', svg: clock(h, 0), choices: near(h, 1, 12).map((v) => `${v} giờ`), answer: `${h} giờ`, explain: `Kim dài chỉ số 12, kim ngắn chỉ số ${h}: ${h} giờ.` };
    }, 3],
    [() => {   // Đồng hồ nào chỉ h giờ
      const h = rnd(1, 12), hs = shuffle(near(h, 1, 12).map(Number).filter((v) => v !== h).slice(0, 2).concat(h));
      return { text: `Đồng hồ nào chỉ ${h} giờ?`, choices: hs.map((v, i) => ({ value: 'ABC'[i], label: 'ABC'[i], svg: clock(v, 0) })), answer: 'ABC'[hs.indexOf(h)], explain: `Đồng hồ ${'ABC'[hs.indexOf(h)]}: kim ngắn chỉ số ${h}, kim dài chỉ số 12.` };
    }, 2],
    [() => {   // Hoạt động trong ngày
      const [e, act, hs, buoi] = pickOne(ACTS), h = pickOne(hs), opts = shuffle([...new Set([h, ...near(h, 1, 12).map(Number)])]).slice(0, 3);
      if (!opts.includes(h)) opts[0] = h;
      return { text: `Việt ${act} ${e} lúc mấy giờ ${buoi}?`, svg: clock(h, 0), choices: shuffle(opts).map((v) => `${v} giờ ${buoi}`), answer: `${h} giờ ${buoi}`, explain: `Đồng hồ chỉ ${h} giờ: Việt ${act} lúc ${h} giờ ${buoi}.` };
    }, 1],
    [() => {   // Kim ngắn, kim dài
      const h = rnd(1, 12), shortHand = Math.random() < 0.6;
      return numQ({ text: `Lúc ${h} giờ đúng, kim ${shortHand ? 'ngắn' : 'dài'} chỉ vào số mấy?`, explain: `${h} giờ: kim ngắn chỉ số ${h}, kim dài chỉ số 12.` }, shortHand ? h : 12, 1, 12);
    }, 1],
    [() => {   // Hôm qua, ngày mai
      const d = rnd(0, 6), tomorrow = Math.random() < 0.5, ans = DAYS[(d + (tomorrow ? 1 : 6)) % 7];
      const others = shuffle(DAYS.filter((x) => x !== ans)).slice(0, 3);
      return { text: `Hôm nay là ${DAYS[d]}. ${tomorrow ? 'Ngày mai' : 'Hôm qua'} là thứ mấy?`, choices: shuffle([ans, ...others]), answer: ans, explain: `Sau ${DAYS[d]} là ${DAYS[(d + 1) % 7]}, trước ${DAYS[d]} là ${DAYS[(d + 6) % 7]}.` };
    }, 2],
    [() => {   // Ngày còn thiếu
      const d = rnd(0, 6), k = rnd(1, 2), seq = [0, 1, 2, 3].map((i) => DAYS[(d + i) % 7]);
      return { text: `${seq.map((x, i) => (i === k ? '?' : x)).join(', ')}. Ngày còn thiếu là ngày nào?`, say: `${seq.map((x, i) => (i === k ? 'chỗ trống' : x)).join(', ')}. Ngày còn thiếu là ngày nào?`, choices: shuffle([seq[k], ...shuffle(DAYS.filter((x) => !seq.includes(x))).slice(0, 2)]), answer: seq[k], explain: `Thứ tự: ${seq.join(', ')}.` };
    }, 1],
    [() => {   // Tờ lịch: thứ – ngày
      const d = rnd(0, 4), date = rnd(2, 26), gap = rnd(1, 2), back = Math.random() < 0.4;
      if (back && d - gap < 0) return gioLich.make.types[6]();
      const d2 = back ? d - gap : d + gap, ans = back ? date - gap : date + gap;
      return numQ100({ text: `${DAYS[d]} là ngày ${date}. Vậy ${DAYS[d2]} cùng tuần đó là ngày mấy?`, explain: `${back ? 'Lùi' : 'Đếm thêm'} ${gap} ngày: ngày ${ans}.` }, ans, 1, 31);
    }, 2],
  ]),
  game() { const d = rnd(0, 4), date = rnd(2, 25), g = rnd(1, 2); return gq(`${DAYS[d]} ngày ${date} → ${DAYS[d + g]}`, date + g, [1, 2], `${DAYS[d]} là ngày ${date}, ${DAYS[d + g]} là ngày ?`, `${DAYS[d + g]} là ngày ${date + g}`); },
};

// ========== Chủ đề 10: Ôn tập cuối năm ==========
const onCuoiNam = {
  id: 'l1-on-cuoi-nam', title: 'Ôn tập cuối năm', emoji: '🏅', read: true,
  tips: ['Ôn các số và phép tính trong phạm vi 10 và 100.', 'Ôn đo độ dài, xem giờ, xem lịch.', 'Đọc kỹ đề, làm chậm mà chắc nhé!'],
  make: mix([[so10.make, 1], [congTru10.make, 1], [so100.make, 2], [congTru100.make, 2], [doDai.make, 1], [gioLich.make, 1],
    [L1(() => {   // Đúng/Sai: chục và đơn vị
      const n = rnd(11, 99), ok = Math.random() < 0.5, c = ok ? Math.floor(n / 10) : n % 10, u = ok ? n % 10 : Math.floor(n / 10);
      if (!ok && c === u) return onCuoiNam.make.types[6]();
      return tf(`Số ${n} gồm ${c} chục và ${u} đơn vị.`, ok, `${n} gồm ${Math.floor(n / 10)} chục và ${n % 10} đơn vị.`);
    }), 1]]),
  game() { return pickOne([so100, congTru100, congTru100, doDai, gioLich]).game(); },
};

export const LOP1_HK2 = [so100, doDai, congTru100, gioLich, onCuoiNam];
