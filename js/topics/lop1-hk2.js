// Toán lớp 1 – học kỳ 2 (SGK Kết nối tri thức, tập 2): số đến 100, độ dài, cộng trừ không nhớ trong 100, giờ và lịch, ôn tập.
import { rnd, pickOne, shuffle, mix, gq } from './util.js';
import { ruler } from './draw.js';
import { clock } from './measure.js';
import { numberToWords } from '../speech.js';
import { train, cards, tens, numGrid, bars, stripGrid } from './lop1-draw.js';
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
const soHaiChuSo = {
  id: 'hai-chu-so', title: 'Số có hai chữ số', emoji: '🍅',
  tips: ['10 đơn vị = 1 chục.', '45 gồm 4 chục và 5 đơn vị.', 'Đọc số: 21 hai mươi mốt, 24 hai mươi tư, 25 hai mươi lăm.'],
  make: mix1([
    [() => {   // Túi chục + quả lẻ
      const c = rnd(1, 9), u = rnd(0, 9), n = c * 10 + u;
      return numQ100({ text: 'Mỗi túi có 10 quả cà chua. Có tất cả mấy quả cà chua?', svg: tens(c, u), explain: `${c} túi là ${c} chục, thêm ${u} quả: ${n} quả.` }, n, 10, 99);
    }, 3],
    [() => {   // n gồm ? chục ? đơn vị
      const n = rnd(11, 99), c = Math.floor(n / 10), u = n % 10, askC = Math.random() < 0.5;
      return numQ({ text: askC ? `${n} gồm ? chục và ${u} đơn vị` : `${n} gồm ${c} chục và ? đơn vị`, say: askC ? `${n} gồm mấy chục và ${u} đơn vị?` : `${n} gồm ${c} chục và mấy đơn vị?`, explain: `${n} gồm ${c} chục và ${u} đơn vị.` }, askC ? c : u, 0, 9);
    }, 2],
    [() => {   // ? gồm c chục u đơn vị
      const c = rnd(1, 9), u = rnd(0, 9);
      return numQ100({ text: `Số gồm ${c} chục và ${u} đơn vị là số nào?`, explain: `${c} chục và ${u} đơn vị là ${c * 10 + u}.` }, c * 10 + u, 10, 99);
    }, 2],
    [() => {   // Đọc / viết số
      const n = rnd(11, 99), others = near100(n, 10, 99).map(Number).filter((v) => v !== n).slice(0, 3);
      if (Math.random() < 0.5) return { text: `Số ${n} đọc là gì?`, choices: shuffle([n, ...others]).map(numberToWords), answer: numberToWords(n), explain: `${n} đọc là "${numberToWords(n)}".` };
      return { text: `Số "${numberToWords(n)}" viết là số nào?`, choices: shuffle([n, ...others]).map(String), answer: String(n), explain: `"${numberToWords(n)}" viết là ${n}.` };
    }, 2],
    [() => {   // Dãy số đếm thêm 1, 2, 5, 10
      const step = pickOne([1, 1, 2, 5, 10]), len = 5, start = rnd(step === 10 ? 0 : 10, 99 - step * (len - 1));
      const base = step === 5 || step === 10 ? start - (start % step) : start;
      const nums = Array.from({ length: len }, (_, i) => base + i * step), k = rnd(1, len - 1);
      return numQ100({ text: 'Số nào còn thiếu trên toa tàu?', svg: train(nums.map((v, i) => (i === k ? '?' : String(v)))), explain: `Đếm thêm ${step}: ${nums.join(', ')}.` }, nums[k], 0, 100);
    }, 2],
  ]),
};

const soSanh100 = {
  id: 'so-sanh', title: 'So sánh số có hai chữ số', emoji: '⚖️',
  tips: ['So sánh số chục trước: số nào nhiều chục hơn thì lớn hơn.', 'Số chục bằng nhau thì so sánh số đơn vị.', '42 > 25 vì 4 chục nhiều hơn 2 chục.'],
  make: mix1([
    [() => {   // Dấu
      const a = rnd(10, 99), b = Math.random() < 0.15 ? a : Math.random() < 0.5 ? Math.floor(a / 10) * 10 + rnd(0, 9) : rnd(10, 99), s = sign(a, b);
      return { text: `${a} ? ${b}`, say: `Chọn dấu đúng: so sánh ${a} và ${b}`, choices: SIGNS, answer: s, show: `${a} ${s} ${b}`, explain: Math.floor(a / 10) === Math.floor(b / 10) ? `Cùng ${Math.floor(a / 10)} chục, so đơn vị: ${a} ${signWord[s]} ${b}.` : `So số chục: ${a} ${signWord[s]} ${b}.` };
    }, 3],
    [() => {   // Lớn nhất / bé nhất
      const nums = [...new Set(Array.from({ length: 4 }, () => rnd(10, 99)))], big = Math.random() < 0.5, ans = big ? Math.max(...nums) : Math.min(...nums);
      return { text: `Số nào ${big ? 'lớn nhất' : 'bé nhất'}?`, choices: nums.map(String), answer: String(ans), explain: `Số ${big ? 'lớn nhất' : 'bé nhất'} là ${ans}.` };
    }, 2],
    [() => {   // Sắp xếp
      const items = [...new Set(Array.from({ length: 6 }, () => rnd(10, 99)))].slice(0, 4), asc = Math.random() < 0.6;
      if (items.length < 4) return soSanh100.make.types[2]();
      return { kind: 'order', text: `Xếp các số theo thứ tự từ ${asc ? 'bé đến lớn' : 'lớn đến bé'}`, order: { items, asc }, answer: [...items].sort((x, y) => (asc ? x - y : y - x)).join(', ') };
    }, 2],
    [() => {   // Chạm số lớn hơn k
      const k = rnd(30, 70), more = Math.random() < 0.5, list = [...new Set(Array.from({ length: 12 }, () => rnd(10, 99)))].slice(0, 8);
      const correct = list.map((v, i) => ((more ? v > k : v < k) ? i : -1)).filter((i) => i >= 0);
      if (list.length < 8 || !correct.length || correct.length === list.length) return soSanh100.make.types[3]();
      return { kind: 'pick', text: `Chạm vào tất cả các số ${more ? 'lớn hơn' : 'bé hơn'} ${k}`, svg: cards(list), pick: { multi: true, correct }, answer: correct.map((i) => list[i]).join(', '), explain: `Các số ${more ? 'lớn hơn' : 'bé hơn'} ${k}: ${correct.map((i) => list[i]).join(', ')}.` };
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
    [() => {   // Liền trước / liền sau
      const n = rnd(10, 98), after = Math.random() < 0.5, ans = after ? n + 1 : n - 1;
      return numQ100({ text: `Số liền ${after ? 'sau' : 'trước'} của ${n} là số nào?`, explain: `Liền ${after ? 'sau' : 'trước'} ${n} là ${ans}.` }, ans, 0, 100);
    }, 2],
    [() => {   // Lập số từ thẻ
      const d = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), big = Math.random() < 0.5, s = [...d].sort((x, y) => y - x);
      const ans = big ? s[0] * 10 + s[1] : s[2] * 10 + s[1];
      return numQ100({ text: `Từ ba thẻ số ${d.join(', ')}, lập số có hai chữ số ${big ? 'lớn nhất' : 'bé nhất'}.`, explain: big ? `Chữ số lớn nhất ${s[0]} làm hàng chục, rồi đến ${s[1]}: ${ans}.` : `Chữ số bé nhất ${s[2]} làm hàng chục, rồi đến ${s[1]}: ${ans}.` }, ans, 10, 99);
    }, 2],
    [() => {   // Số tròn chục
      const list = shuffle([...Array(9)].map((_, i) => (i + 1) * 10)).slice(0, 2).concat(Array.from({ length: 6 }, () => rnd(1, 9) * 10 + rnd(1, 9)));
      const items = shuffle([...new Set(list)]), correct = items.map((v, i) => (v % 10 === 0 ? i : -1)).filter((i) => i >= 0);
      return { kind: 'pick', text: 'Chạm vào tất cả các số tròn chục', svg: cards(items), pick: { multi: true, correct }, answer: correct.map((i) => items[i]).join(', '), explain: 'Số tròn chục có chữ số 0 ở hàng đơn vị.' };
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

// ========== Chủ đề 7: Độ dài và đo độ dài ==========
const OBJ_LEN = [['✏️', 'Bút chì', 15], ['🖍️', 'Bút sáp', 8], ['📏', 'Thước kẻ', 20], ['📘', 'Quyển vở', 24], ['🧽', 'Cục tẩy', 4], ['🥄', 'Cái thìa', 14], ['🖌️', 'Bút lông', 18]];
const doDai = {
  id: 'l1-do-dai', title: 'Độ dài và đo độ dài', emoji: '📏', read: true,
  tips: ['Đặt một đầu đồ vật trùng vạch 0 của thước rồi đọc số ở đầu kia.', 'Xăng-ti-mét viết tắt là cm.', 'Có thể ước lượng bằng gang tay, sải tay, bước chân.'],
  make: mix1([
    [() => {   // Dài hơn / ngắn hơn
      const a = rnd(3, 11), b = a + pickOne([-3, -2, -1, 1, 2, 3]), longer = Math.random() < 0.5;
      const ans = (longer ? a > b : a < b) ? 'Băng A' : 'Băng B';
      return { text: `Băng giấy nào ${longer ? 'dài hơn' : 'ngắn hơn'}?`, svg: bars([a, b]), choices: ['Băng A', 'Băng B'], answer: ans, explain: `${ans} ${longer ? 'dài hơn' : 'ngắn hơn'}.` };
    }, 2],
    [() => {   // Dài nhất / cao nhất
      const tall = Math.random() < 0.5, lens = shuffle([3, 4, 5, 6, 7, 8, 9, 10, 11].slice(0, 9)).slice(0, tall ? 4 : 3), most = Math.random() < 0.5;
      const v = most ? Math.max(...lens) : Math.min(...lens), name = 'ABCD'[lens.indexOf(v)];
      const word = tall ? (most ? 'cao nhất' : 'thấp nhất') : (most ? 'dài nhất' : 'ngắn nhất');
      return { text: tall ? `Cây nào ${word}?` : `Băng giấy nào ${word}?`, svg: bars(lens.map((l) => (tall ? Math.min(l, 9) : l)), tall), choices: [...'ABCD'.slice(0, lens.length)].map((c) => (tall ? `Cây ${c}` : `Băng ${c}`)), answer: tall ? `Cây ${name}` : `Băng ${name}`, explain: `${tall ? 'Cây' : 'Băng'} ${name} ${word}.` };
    }, 2],
    [() => {   // Đo bằng thước
      const L = rnd(3, 11), [e, name] = pickOne(OBJ_LEN);
      return { text: `${name} ${e} dài mấy xăng-ti-mét?`, svg: ruler(12, 0, L, e), choices: near(L, 1, 12).map((v) => `${v} cm`), answer: `${L} cm`, explain: `Đầu bên trái ở vạch 0, đầu bên phải ở vạch ${L}: dài ${L} cm.` };
    }, 3],
    [() => {   // Băng giấy trên lưới ô 1 cm
      const L = rnd(2, 9);
      return { text: 'Mỗi ô vuông cạnh 1 cm. Băng giấy dài mấy xăng-ti-mét?', svg: stripGrid(L), choices: near(L, 1, 10).map((v) => `${v} cm`), answer: `${L} cm`, explain: `Băng giấy dài ${L} ô vuông: ${L} cm.` };
    }, 2],
    [() => {   // Ước lượng hợp lý
      const [e, name, L] = pickOne(OBJ_LEN), wrong = shuffle([...new Set([1, 2, 50, 60, 90, 100, L * 4])].filter((v) => Math.abs(v - L) > L / 2 && v <= 100)).slice(0, 2);
      return { text: `${name} ${e} dài khoảng bao nhiêu?`, choices: shuffle([L, ...wrong]).map((v) => `${v} cm`), answer: `${L} cm`, explain: `${name} dài khoảng ${L} cm.` };
    }, 1],
    [() => {   // Hơn kém
      const a = rnd(5, 20), b = rnd(1, a - 1);
      return numQ100({ text: `Băng xanh dài ${a} cm, băng đỏ dài ${b} cm. Băng xanh dài hơn băng đỏ mấy xăng-ti-mét?`, calc: undefined, explain: `${a} − ${b} = ${a - b} (cm).` }, a - b, 0, 20);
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
const ADD_STORY = [
  (a, b) => `Bạn Mai gấp được ${a} chiếc thuyền giấy, em Mi gấp được ${b} chiếc. Cả hai chị em gấp được bao nhiêu chiếc thuyền?`,
  (a, b) => `Một cây có ${a} quả cà chua, cây kia có ${b} quả. Cả hai cây có bao nhiêu quả cà chua?`,
  (a, b) => `Đoàn tàu A có ${a} toa, đoàn tàu B có ${b} toa. Cả hai đoàn tàu có bao nhiêu toa?`,
];
const SUB_STORY = [
  (a, b) => `Cây dừa có ${a} quả, các bạn hái xuống ${b} quả. Trên cây còn lại bao nhiêu quả dừa?`,
  (a, b) => `Đống gạch có ${a} viên, Rô-bốt lấy đi ${b} viên để xây tường. Đống gạch còn lại bao nhiêu viên?`,
  (a, b) => `Nam có ${a} viên bi, Nam cho Việt ${b} viên. Nam còn lại bao nhiêu viên bi?`,
];
const col = (op, [a, b]) => ({ kind: 'column', text: 'Đặt tính rồi tính ✍️', say: `Đặt tính rồi tính: ${a} ${op === '+' ? 'cộng' : 'trừ'} ${b}`, col: { op, a, b }, show: op === '+' ? a + b : a - b, answer: String(op === '+' ? a + b : a - b) });

const cong100 = {
  id: 'cong', title: 'Phép cộng (không nhớ)', emoji: '➕',
  tips: ['Đặt tính: viết các số thẳng cột, đơn vị thẳng đơn vị, chục thẳng chục.', 'Tính từ phải sang trái: cộng đơn vị trước, chục sau.', 'Cộng nhẩm số tròn chục: 3 chục + 4 chục = 7 chục.'],
  make: mix([
    [() => col('+', addPair(false)), 2],
    [() => col('+', addPair(true)), 2],
    [() => { const a = rnd(1, 8), b = rnd(1, 9 - a); return numQ100({ text: `Tính nhẩm: ${a * 10} + ${b * 10} = ?`, explain: `${a} chục + ${b} chục = ${a + b} chục: ${(a + b) * 10}.` }, (a + b) * 10, 10, 100); }, 2],
    [() => { const [a, b] = addPair(Math.random() < 0.5); return numQ100({ text: pickOne(ADD_STORY)(a, b), explain: `${a} + ${b} = ${a + b}.` }, a + b); }, 2],
    [() => { const [a, b] = addPair(true); return numQ100({ text: `${a} + ? = ${a + b}`, calc: [], explain: `${a + b} − ${a} = ${b}.` }, b); }, 1],
  ]),
};
const tru100 = {
  id: 'tru', title: 'Phép trừ (không nhớ)', emoji: '➖',
  tips: ['Đặt tính thẳng cột rồi trừ từ phải sang trái.', 'Trừ đơn vị trước, trừ chục sau.', 'Trừ nhẩm số tròn chục: 6 chục − 2 chục = 4 chục.'],
  make: mix([
    [() => col('-', subPair(false)), 2],
    [() => col('-', subPair(true)), 2],
    [() => { const a = rnd(2, 9), b = rnd(1, a); return numQ100({ text: `Tính nhẩm: ${a * 10} − ${b * 10} = ?`, explain: `${a} chục − ${b} chục = ${a - b} chục: ${(a - b) * 10}.` }, (a - b) * 10, 0, 90); }, 2],
    [() => { const [a, b] = subPair(Math.random() < 0.5); return numQ100({ text: pickOne(SUB_STORY)(a, b), explain: `${a} − ${b} = ${a - b}.` }, a - b); }, 2],
    [() => { const [a, b] = subPair(true); return numQ100({ text: `${a} − ? = ${a - b}`, calc: [], explain: `${a} − ${a - b} = ${b}.` }, b); }, 1],
  ]),
};
const exprAny = () => { const add = Math.random() < 0.5, [a, b] = add ? addPair(Math.random() < 0.6) : subPair(Math.random() < 0.6); return add ? [`${a} + ${b}`, a + b] : [`${a} − ${b}`, a - b]; };
const luyen100 = {
  id: 'luyen-tap', title: 'Luyện tập chung', emoji: '🧩',
  tips: ['Tính lần lượt từ trái sang phải: 59 − 2 − 4 = 57 − 4 = 53.', 'Tìm chữ số còn thiếu: thử tính từng hàng.', 'So sánh: tính kết quả trước rồi mới so sánh.'],
  make: mix([
    [() => {   // Chuỗi hai phép tính (không nhớ ở mỗi bước)
      if (Math.random() < 0.5) {
        const t = rnd(1, 8), u = rnd(0, 6), p = rnd(1, 8 - u), r = rnd(1, 9 - u - p), x = t * 10 + u;
        return numQ100({ text: `${x} + ${p} + ${r} = ?`, explain: `${x} + ${p} = ${x + p}, ${x + p} + ${r} = ${x + p + r}.` }, x + p + r);
      }
      const a = rnd(2, 9) * 10 + rnd(2, 9), u = a % 10, b = rnd(1, u - 1), c = rnd(1, u - b);
      return numQ100({ text: `${a} − ${b} − ${c} = ?`, explain: `${a} − ${b} = ${a - b}, ${a - b} − ${c} = ${a - b - c}.` }, a - b - c);
    }, 2],
    [() => {   // Chữ số còn thiếu
      const [a, b] = addPair(true), s = a + b, hideTens = Math.random() < 0.5, d = hideTens ? Math.floor(a / 10) : a % 10;
      const shown = hideTens ? `?${a % 10}` : `${Math.floor(a / 10)}?`;
      return numQ({ text: `${shown} + ${b} = ${s}. Chữ số còn thiếu là mấy?`, say: `Số ${hideTens ? `mấy ${a % 10}` : `${Math.floor(a / 10)} mấy`} cộng ${b} bằng ${s}. Chữ số còn thiếu là mấy?`, calc: [], explain: `${a} + ${b} = ${s}.` }, d, 0, 9);
    }, 2],
    [() => {   // Cân thăng bằng: túi đỏ = hai túi kia
      const [a, b] = addPair(true);
      return numQ100({ text: `Hai bên cân thăng bằng ⚖️. Một bên là túi đỏ, bên kia là túi ${a} quả và túi ${b} quả. Túi đỏ có bao nhiêu quả thông?`, explain: `${a} + ${b} = ${a + b} (quả).` }, a + b);
    }, 1],
    [() => {   // So sánh phép tính với số
      const [t, v] = exprAny(), n = Math.max(0, Math.min(99, v + pickOne([0, 1, -1, 10, -10]))), s = sign(v, n);
      return { text: `${t} ? ${n}`, say: `Chọn dấu đúng: so sánh ${t} với ${n}`, calc: [], choices: SIGNS, answer: s, show: `${t} ${s} ${n}`, explain: `${t} = ${v}, mà ${v} ${signWord[s]} ${n}.` };
    }, 2],
    [() => {   // Kết quả lớn nhất
      const ops = [exprAny(), exprAny(), exprAny()];
      if (new Set(ops.map((o) => o[1])).size < 3) return luyen100.make.types[4]();
      const best = ops.reduce((x, y) => (y[1] > x[1] ? y : x));
      return { text: 'Phép tính nào có kết quả lớn nhất?', calc: [], choices: ops.map((o) => o[0]), answer: best[0], explain: ops.map((o) => `${o[0]} = ${o[1]}`).join(', ') + '.' };
    }, 1],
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
