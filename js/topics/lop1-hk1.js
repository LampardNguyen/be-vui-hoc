// Toán lớp 1 – học kỳ 1 (SGK Kết nối tri thức, tập 1). Chương = chủ đề, phần = bài.
// Câu hỏi: { text, say? (câu đọc to, mặc định đọc text), svg?, choices, answer, explain } — xem js/ui/kinds.js.
import { rnd, pickOne, shuffle, mix, gq } from './util.js';
import { things, twoGroups, pairRows, twoRows, dice, train, sticks, cards, flatSvg, flatField, shapeRow, houses, row, table, trafficLight } from './lop1-draw.js';
import { svg, box, cubeStack, COLORS, balance } from './draw.js';
import { penguins, bundles, tagged, chain, emojiPic } from './lop1-pics.js';

// Đồ vật để đếm: [emoji, tên].
export const ITEMS = [['🐥', 'gà con'], ['🐟', 'con cá'], ['🍎', 'quả táo'], ['🌸', 'bông hoa'], ['🐰', 'con thỏ'], ['⭐', 'ngôi sao'],
  ['🎈', 'quả bóng bay'], ['🍓', 'quả dâu'], ['🐞', 'con bọ rùa'], ['🦋', 'con bướm'], ['🥕', 'củ cà rốt'], ['🍊', 'quả cam'], ['🦆', 'con vịt'], ['🚗', 'ô tô']];
const PAIRS = [[['🐸', 'ếch'], ['🍃', 'lá sen']], [['🐰', 'thỏ'], ['🥕', 'cà rốt']], [['🐱', 'mèo'], ['🐟', 'cá']], [['🐝', 'ong'], ['🌼', 'hoa']],
  [['🐶', 'cún'], ['🦴', 'khúc xương']], [['🐿️', 'sóc'], ['🌰', 'hạt dẻ']], [['🐥', 'gà con'], ['🪱', 'con sâu']]];
const WORDS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];

// Lớp 1 phạm vi 10: tắt nút đặt tính / tính từng bước (calc: []).
export const L1 = (fn) => () => ({ calc: [], ...fn() });
export const mix1 = (list) => mix(list.map(([fn, w]) => [L1(fn), w]));

// 4 lựa chọn số gần đáp án, nằm trong [lo, hi].
export function near(ans, lo = 0, hi = 10) {
  const set = new Set([ans]);
  for (const d of shuffle([1, -1, 2, -2, 3, -3, 4, -4, 5, -5])) {
    if (set.size === 4) break;
    if (ans + d >= lo && ans + d <= hi) set.add(ans + d);
  }
  return shuffle([...set]).map(String);
}
export const numQ = (q, ans, lo, hi) => ({ ...q, choices: near(ans, lo, hi), answer: String(ans) });
const TF = ['Đúng', 'Sai'];
export const tf = (text, ok, explain, say) => ({ text, say, choices: TF, tf: true, answer: ok ? 'Đúng' : 'Sai', explain });
export const sign = (a, b) => (a > b ? '>' : a < b ? '<' : '=');
const signWord = { '>': 'lớn hơn', '<': 'bé hơn', '=': 'bằng' };
export const SIGNS = ['<', '=', '>'];

// ========== Chủ đề 1: Các số từ 0 đến 10 ==========
const dem = {
  id: 'dem', title: 'Đếm số 0 – 10', emoji: '🔢',
  tips: ['Đếm lần lượt từng đồ vật, chạm tay vào mỗi cái một lần.', 'Không có đồ vật nào thì viết số 0.', 'Đếm thêm: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10.'],
  make: mix1([
    [() => {   // Đếm đồ vật
      const n = Math.random() < 0.08 ? 0 : rnd(1, 10), [e, name] = pickOne(ITEMS);
      return numQ({ text: n ? `Có mấy ${name}?` : `Trong khay có mấy ${name}?`, svg: things(n, e), explain: n ? `Đếm lần lượt được ${n} ${name}.` : 'Khay trống, không có cái nào: số 0.' }, n);
    }, 3],
    [() => {   // Chọn hình có đúng n đồ vật
      const n = rnd(2, 10), [e, name] = pickOne(ITEMS);
      const counts = shuffle(near(n, 1, 10).slice(0, 3).map(Number).filter((v) => v !== n).slice(0, 2).concat(n));
      const choices = counts.map((c, i) => ({ value: 'ABC'[i], label: 'ABC'[i], svg: things(c, e) }));
      return { text: `Hình nào có đúng ${n} ${name}?`, choices, answer: 'ABC'[counts.indexOf(n)], explain: `Hình ${'ABC'[counts.indexOf(n)]} có ${n} ${name}.` };
    }, 2],
    [() => {   // Chấm xúc xắc
      const two = Math.random() < 0.5, a = rnd(1, 6), b = two ? rnd(1, Math.min(6, 10 - a)) : 0;
      return numQ({ text: two ? 'Hai mặt xúc xắc có tất cả mấy chấm?' : 'Mặt xúc xắc có mấy chấm?', svg: two ? dice(a, b) : dice(a), explain: two ? `Đếm hết các chấm: ${a + b} chấm.` : `Có ${a} chấm.` }, a + b);
    }, 2],
    [() => {   // Thêm mấy để có n
      const n = rnd(3, 10), a = rnd(Math.max(1, n - 3), n - 1), [e, name] = pickOne(ITEMS);
      return numQ({ text: `Có ${a} ${name}. Cần thêm mấy ${name} nữa để có ${n} ${name}?`, svg: things(a, e), explain: `Đếm thêm từ ${a} đến ${n}: thêm ${n - a} ${name}.` }, n - a, 1, 5);
    }, 2],
    [() => {   // Đoàn tàu số
      const up = Math.random() < 0.6, len = rnd(5, 6), start = up ? rnd(0, 10 - len + 1) : rnd(len - 1, 10);
      const nums = Array.from({ length: len }, (_, i) => (up ? start + i : start - i)), k = rnd(1, len - 1);
      const cars = nums.map((v, i) => (i === k ? '?' : String(v)));
      return numQ({ text: up ? 'Số nào còn thiếu trên toa tàu? (đếm thêm)' : 'Số nào còn thiếu trên toa tàu? (đếm lùi)', say: 'Số nào còn thiếu trên toa tàu?', svg: train(cars), explain: `Dãy số: ${nums.join(', ')}.` }, nums[k]);
    }, 2],
    [() => {   // Số ↔ chữ
      const n = rnd(0, 10), toWord = Math.random() < 0.5, pic = things(n, pickOne(ITEMS)[0]);
      const others = shuffle([...Array(11).keys()].filter((v) => v !== n && Math.abs(v - n) <= 4)).slice(0, 3);
      if (toWord) return { text: `Số ${n} đọc là gì?`, svg: pic, choices: shuffle([n, ...others]).map((v) => WORDS[v]), answer: WORDS[n], explain: `${n} đọc là "${WORDS[n]}".` };
      return { text: `Số "${WORDS[n]}" viết là số nào?`, svg: pic, choices: shuffle([n, ...others]).map(String), answer: String(n), explain: `"${WORDS[n]}" viết là ${n}.` };
    }, 1],
  ]),
};

const nhieuIt = {
  id: 'nhieu-it', title: 'Nhiều hơn, ít hơn, bằng nhau', emoji: '⚖️',
  tips: ['Nối mỗi cái ở hàng trên với một cái ở hàng dưới.', 'Hàng còn thừa là hàng nhiều hơn, hàng thiếu là hàng ít hơn.', 'Nối vừa hết thì hai hàng bằng nhau.'],
  make: mix1([
    [() => {   // Đúng / Sai
      const [[ea, na], [eb, nb]] = pickOne(PAIRS), a = rnd(2, 7), b = Math.random() < 0.25 ? a : rnd(2, 7);
      const kind = pickOne(['nhiều hơn', 'ít hơn', 'bằng']), real = a > b ? 'nhiều hơn' : a < b ? 'ít hơn' : 'bằng';
      return { ...tf(`Số ${na} ${ea} ${kind} số ${nb} ${eb}. Đúng hay sai?`, kind === real, `Nối từng cặp: số ${na} ${real} số ${nb}.`), svg: pairRows(a, b, ea, eb) };
    }, 3],
    [() => {   // Hàng nào nhiều hơn / ít hơn
      const [e] = pickOne(ITEMS), a = rnd(3, 9), b = pickOne([-2, -1, 1, 2]) + a, more = Math.random() < 0.5;
      if (b < 1 || b > 10) return { text: 'Hàng nào nhiều hơn?', svg: twoRows(a, a + 1, e, e), choices: ['Hàng A', 'Hàng B'], answer: 'Hàng B', explain: `Hàng A có ${a}, hàng B có ${a + 1}.` };
      const ans = (more ? a > b : a < b) ? 'Hàng A' : 'Hàng B';
      return { text: `Hàng nào ${more ? 'nhiều hơn' : 'ít hơn'}?`, svg: twoRows(a, b, e, e), choices: ['Hàng A', 'Hàng B'], answer: ans, explain: `Hàng A có ${a}, hàng B có ${b}.` };
    }, 2],
    [() => {   // Thêm cho bằng nhau
      const [[ea, na], [eb, nb]] = pickOne(PAIRS), a = rnd(3, 7), b = rnd(1, a - 1);
      return numQ({ text: `Cần thêm mấy ${nb} để số ${nb} bằng số ${na}?`, svg: pairRows(a, b, ea, eb), explain: `Có ${a} ${na}, ${b} ${nb}: thêm ${a - b} ${nb} nữa là bằng nhau.` }, a - b, 1, 6);
    }, 2],
  ]),
};

const soSanh10 = {
  id: 'so-sanh', title: 'So sánh số', emoji: '🐊',
  tips: ['Dấu > đọc là "lớn hơn", dấu < đọc là "bé hơn", dấu = đọc là "bằng".', 'Miệng dấu > < luôn mở về phía số lớn hơn.', 'Đếm thêm, số nào đứng sau thì lớn hơn.'],
  make: mix1([
    [() => {   // Dấu giữa hai số
      const a = rnd(0, 10), b = Math.random() < 0.2 ? a : rnd(0, 10), s = sign(a, b);
      return { text: `${a} ? ${b}`, say: `Chọn dấu đúng: so sánh ${a} và ${b}`, svg: twoGroups(a, b, '🔵', '🔴'), choices: SIGNS, answer: s, show: `${a} ${s} ${b}`, explain: `${a} ${signWord[s]} ${b}.` };
    }, 3],
    [() => {   // Dấu giữa hai nhóm
      const [[ea, na], [eb, nb]] = pickOne(PAIRS), a = rnd(1, 6), b = Math.random() < 0.25 ? a : rnd(1, 6), s = sign(a, b);
      return { text: `Số ${na} ? số ${nb}`, say: `Chọn dấu đúng: so sánh số ${na} và số ${nb}`, svg: twoGroups(a, b, ea, eb), choices: SIGNS, answer: s, show: `${a} ${s} ${b}`, explain: `Có ${a} ${na} và ${b} ${nb}: ${a} ${s} ${b}.` };
    }, 2],
    [() => {   // Lớn nhất / bé nhất
      const nums = shuffle([...Array(11).keys()]).slice(0, rnd(3, 4)), big = Math.random() < 0.5;
      const ans = big ? Math.max(...nums) : Math.min(...nums);
      return { kind: 'pick', text: `Chạm vào chú chim cánh cụt mang số ${big ? 'lớn nhất' : 'bé nhất'}`, svg: penguins(nums), pick: { multi: false, correct: [nums.indexOf(ans)] }, answer: String(ans), explain: `Trong các số ${nums.join(', ')}, số ${big ? 'lớn nhất' : 'bé nhất'} là ${ans}.` };
    }, 2],
    [() => {   // Chạm các số lớn hơn / bé hơn k
      const k = rnd(3, 7), more = Math.random() < 0.5, list = shuffle([...Array(11).keys()]).slice(0, 8);
      const correct = list.map((v, i) => ((more ? v > k : v < k) ? i : -1)).filter((i) => i >= 0);
      if (!correct.length || correct.length === list.length) return soSanh10.make.types[3]();
      return { kind: 'pick', text: `Chạm vào tất cả các số ${more ? 'lớn hơn' : 'bé hơn'} ${k}`, svg: cards(list), pick: { multi: true, correct }, answer: correct.map((i) => list[i]).join(', '), explain: `Các số ${more ? 'lớn hơn' : 'bé hơn'} ${k}: ${correct.map((i) => list[i]).join(', ')}.` };
    }, 1],
    [() => {   // Sắp xếp
      const items = shuffle([...Array(11).keys()]).slice(0, 4), asc = Math.random() < 0.6;
      return { kind: 'order', text: `Xếp các số theo thứ tự từ ${asc ? 'bé đến lớn' : 'lớn đến bé'}`, order: { items, asc }, answer: [...items].sort((x, y) => (asc ? x - y : y - x)).join(', ') };
    }, 1],
  ]),
};

const mayVaMay = {
  id: 'may-va-may', title: 'Mấy và mấy', emoji: '🐠',
  tips: ['5 gồm 2 và 3: tách 5 thành hai nhóm 2 và 3.', 'Hai nhóm gộp lại được bao nhiêu thì số đó gồm hai nhóm ấy.', '6 gồm 1 và 5, 2 và 4, 3 và 3.'],
  make: mix1([
    [() => {   // n gồm a và ?
      const n = rnd(2, 10), a = rnd(1, n - 1);
      return numQ({ text: `${n} gồm ${a} và ?`, say: `${n} gồm ${a} và mấy?`, svg: sticks(a, n - a, true), explain: `${n} gồm ${a} và ${n - a}.` }, n - a, 1, 9);
    }, 3],
    [() => {   // Hai bể: a và b được ?
      const [e, name] = pickOne(ITEMS), a = rnd(1, 6), b = rnd(1, Math.min(6, 10 - a));
      return numQ({ text: `${a} ${name} và ${b} ${name} được mấy ${name}?`, svg: twoGroups(a, b, e), explain: `${a} và ${b} được ${a + b}.` }, a + b, 2, 10);
    }, 2],
    [() => {   // Tách que tính
      const n = rnd(4, 10), a = rnd(1, n - 1);
      return numQ({ text: `Tách ${n} que tính thành 2 nhóm. Nhóm thứ nhất có ${a} que. Nhóm thứ hai có mấy que?`, svg: sticks(a, n - a, true), explain: `${n} gồm ${a} và ${n - a}.` }, n - a, 1, 9);
    }, 2],
  ]),
};

const PARTS_1 = [dem, nhieuIt, soSanh10, mayVaMay];
export const so10 = {
  id: 'l1-so-10', title: 'Các số từ 0 đến 10', emoji: '🔟', read: true,
  tips: ['Đếm từ 0 đến 10 và đếm lùi từ 10 về 0.', 'Dấu > lớn hơn, < bé hơn, = bằng.', '5 gồm 2 và 3, 6 gồm 4 và 2…'],
  parts: PARTS_1,
  make: mix(PARTS_1.map((p) => [p.make, 1])),
  game() {
    const k = rnd(0, 2), a = rnd(0, 10);
    if (k === 0) { const b = rnd(1, 10 - Math.min(a, 9)); return gq(`${a} và ${b} được mấy?`, a + b, [1, 2], `${a} và ${b} được ?`, `${a} và ${b} được ${a + b}`); }
    if (k === 1) { const n = rnd(2, 10), x = rnd(1, n - 1); return gq(`${n} gồm ${x} và mấy?`, n - x, [1, 2], `${n} gồm ${x} và ?`, `${n} gồm ${x} và ${n - x}`); }
    const up = a < 10 ? a + 1 : a - 1;
    return gq(up > a ? `Số liền sau ${a}` : `Số liền trước ${a}`, up, [1, 2], up > a ? `Số liền sau ${a} là ?` : `Số liền trước ${a} là ?`, up > a ? `Sau ${a} là ${up}` : `Trước ${a} là ${up}`);
  },
};

// ========== Chủ đề 3: Phép cộng, phép trừ trong phạm vi 10 ==========
const plus = (s = 10) => { const c = rnd(1, s), a = rnd(0, c); return [a, c - a, c]; };
const minus = (s = 10) => { const a = rnd(1, s), b = rnd(0, a); return [a, b, a - b]; };
// Bài toán có lời kèm tranh: trả về [đề, hình] (cộng: hai nhóm; trừ: phần bớt đi bị gạch chéo).
const STORY_ADD = [
  (a, b) => [`Có ${a} con vịt dưới ao và ${b} con vịt trên bờ. Có tất cả mấy con vịt?`, twoGroups(a, b, '🦆')],
  (a, b) => [`Mai có ${a} bông hoa, Nam có ${b} bông hoa. Cả hai bạn có mấy bông hoa?`, twoGroups(a, b, '🌸', '🌼')],
  (a, b) => [`Trên cành có ${a} con chim, thêm ${b} con chim bay tới. Trên cành có tất cả mấy con chim?`, twoGroups(a, b, '🐦')],
  (a, b) => [`Bến xe có ${a} ô tô, có thêm ${b} ô tô đến. Bến xe có tất cả mấy ô tô?`, twoGroups(a, b, '🚗', '🚙')],
];
const STORY_SUB = [
  (a, b) => [`Trong bể có ${a} con cá, bạn vớt ra ${b} con. Trong bể còn lại mấy con cá?`, things(a, '🐟', b)],
  (a, b) => [`Có ${a} quả bóng bay, ${b} quả bay mất. Còn lại mấy quả bóng bay?`, things(a, '🎈', b)],
  (a, b) => [`Trên cây có ${a} quả cam, mẹ hái ${b} quả. Trên cây còn lại mấy quả cam?`, things(a, '🍊', b)],
  (a, b) => [`Có ${a} bạn đang chơi, ${b} bạn về nhà. Còn lại mấy bạn đang chơi?`, things(a, '🧒', b)],
];

const cong = {
  id: 'cong', title: 'Phép cộng', emoji: '➕',
  tips: ['Gộp lại hoặc thêm vào thì làm phép cộng.', 'Một số cộng với 0 bằng chính số đó: 4 + 0 = 4.', 'Đổi chỗ hai số, kết quả không đổi: 6 + 2 = 2 + 6.'],
  make: mix1([
    [() => {   // Gộp hai nhóm
      const [e] = pickOne(ITEMS), a = rnd(1, 6), b = rnd(1, Math.min(6, 10 - a));
      return numQ({ text: `${a} + ${b} = ?`, svg: twoGroups(a, b, e), explain: `Gộp ${a} và ${b} được ${a + b}: ${a} + ${b} = ${a + b}.` }, a + b, 1, 10);
    }, 3],
    [() => { const [a, b, c] = plus(); return numQ({ text: `${a} + ${b} = ?`, svg: sticks(a, b), explain: `Đếm thêm ${b} từ ${a}: ${a} + ${b} = ${c}.` }, c); }, 3],
    [() => {   // Số còn thiếu
      const [a, b, c] = plus(), first = Math.random() < 0.5;
      return numQ({ text: first ? `? + ${b} = ${c}` : `${a} + ? = ${c}`, svg: first ? sticks(b, a, true) : sticks(a, b, true), explain: `${a} + ${b} = ${c}, vậy số cần điền là ${first ? a : b}.` }, first ? a : b);
    }, 2],
    [() => { const a = rnd(0, 10), left = Math.random() < 0.5; return numQ({ text: left ? `0 + ${a} = ?` : `${a} + 0 = ?`, svg: left ? twoGroups(0, a, '🍎') : twoGroups(a, 0, '🍎'), explain: `Cộng với 0 thì kết quả bằng chính số đó: ${a}.` }, a); }, 1],
    [() => {   // Đổi chỗ
      const a = rnd(1, 8), b = rnd(1, 10 - a), ok = Math.random() < 0.5, c = ok ? a : a + pickOne([1, -1]);
      if (!ok && (c < 0 || c + b > 10 || c === a)) return cong.make.types[4]();
      return { ...tf(`${a} + ${b} = ${b} + ${c}`, ok, `${a} + ${b} = ${a + b}, còn ${b} + ${c} = ${b + c}.`, `${a} cộng ${b} bằng ${b} cộng ${c}. Đúng hay sai?`), svg: twoGroups(a, b, '🐥', '🐰') };
    }, 1],
    [() => { const a = rnd(1, 7), b = rnd(1, 10 - a), [text, pic] = pickOne(STORY_ADD)(a, b); return numQ({ text, svg: pic, explain: `${a} + ${b} = ${a + b}.` }, a + b); }, 2],
  ]),
};

const tru = {
  id: 'tru', title: 'Phép trừ', emoji: '➖',
  tips: ['Bớt đi, vớt ra, bay mất… thì làm phép trừ.', 'Một số trừ đi 0 bằng chính số đó; một số trừ đi chính nó bằng 0.', 'Có thể đếm lùi: 7 − 2 → 6, 5.'],
  make: mix1([
    [() => {   // Bớt đi (gạch chéo)
      const [e] = pickOne(ITEMS), a = rnd(2, 10), b = rnd(1, a - 1);
      return numQ({ text: `${a} − ${b} = ?`, svg: things(a, e, b), explain: `Có ${a}, bớt đi ${b} (gạch chéo), còn lại ${a - b}.` }, a - b);
    }, 3],
    [() => { const [a, b, c] = minus(); return numQ({ text: `${a} − ${b} = ?`, svg: a ? bundles(0, a, 0, b) : things(0, '🍎'), explain: `Đếm lùi ${b} từ ${a}: ${a} − ${b} = ${c}.` }, c); }, 3],
    [() => {   // Số còn thiếu
      const [a, b, c] = minus(), k = rnd(0, 1);
      return numQ({ text: k ? `${a} − ? = ${c}` : `? − ${b} = ${c}`, svg: k ? things(a, '🍓', b) : things(c, '🍓'), explain: `${a} − ${b} = ${c}, vậy số cần điền là ${k ? b : a}.` }, k ? b : a);
    }, 2],
    [() => { const a = rnd(1, 10), z = Math.random() < 0.5; return numQ({ text: z ? `${a} − 0 = ?` : `${a} − ${a} = ?`, svg: things(a, '🎈', z ? 0 : a), explain: z ? `Trừ đi 0 thì vẫn là ${a}.` : 'Bớt hết thì còn 0.' }, z ? a : 0); }, 1],
    [() => {   // Chạm phép trừ có kết quả bằng k
      const k = rnd(1, 6), list = [];
      while (list.length < 6) {
        const a = rnd(k, 10), right = list.filter((x) => x.r === k).length < 2 && Math.random() < 0.45;
        const b = right ? a - k : rnd(0, a);
        if (!list.some((x) => x.t === `${a} − ${b}`)) list.push({ t: `${a} − ${b}`, r: a - b });
      }
      const correct = list.map((x, i) => (x.r === k ? i : -1)).filter((i) => i >= 0);
      if (!correct.length) return tru.make.types[4]();
      return { kind: 'pick', text: `Chạm vào các phép tính có kết quả bằng ${k}`, svg: cards(list.map((x) => x.t), 3), pick: { multi: true, correct }, answer: correct.map((i) => list[i].t).join('; '), explain: list.map((x) => `${x.t} = ${x.r}`).join(', ') + '.' };
    }, 1],
    [() => { const a = rnd(3, 10), b = rnd(1, a - 1), [text, pic] = pickOne(STORY_SUB)(a, b); return numQ({ text, svg: pic, explain: `${a} − ${b} = ${a - b}.` }, a - b); }, 2],
  ]),
};

// Phép tính ngẫu nhiên có kết quả trong 0–10 (chuỗi + giá trị).
const anyOp = () => (Math.random() < 0.5 ? (([a, b, c]) => [`${a} + ${b}`, c])(plus()) : (([a, b, c]) => [`${a} − ${b}`, c])(minus()));

const bang = {
  id: 'bang', title: 'Bảng cộng, bảng trừ', emoji: '📋',
  tips: ['Thuộc bảng cộng, bảng trừ trong phạm vi 10 giúp con tính thật nhanh.', 'Tính từ trái sang phải: 9 − 3 − 2 = 6 − 2 = 4.', 'So sánh: tính kết quả phép tính trước rồi mới so sánh.'],
  make: mix1([
    [() => {   // Cùng kết quả
      const [t, v] = anyOp(), wrong = new Set();
      let right = null, guard = 0;
      while ((!right || wrong.size < 2) && guard++ < 200) {
        const [t2, v2] = anyOp();
        if (t2 === t) continue;
        if (v2 === v) right ||= t2; else if (wrong.size < 2) wrong.add(t2);
      }
      if (!right) return bang.make.types[0]();
      return { text: `Phép tính nào có cùng kết quả với ${t}?`, svg: tagged('🎈', [t], false), say: `Phép tính nào có cùng kết quả với ${t}`, choices: shuffle([right, ...wrong]), answer: right, explain: `${t} = ${v}, ${right} = ${v}.` };
    }, 2],
    [() => {   // So sánh số với phép tính
      const [t, v] = anyOp(), n = Math.min(10, Math.max(0, v + pickOne([0, 1, -1, 2, -2]))), left = Math.random() < 0.5;
      const s = left ? sign(n, v) : sign(v, n), text = left ? `${n} ? ${t}` : `${t} ? ${n}`;
      return { text, say: `Chọn dấu đúng: so sánh ${left ? `${n} với ${t}` : `${t} với ${n}`}`, svg: left ? balance(n, t) : balance(t, n), tilt: s === '>' ? -1 : s === '<' ? 1 : 0, choices: SIGNS, answer: s, show: text.replace('?', s), explain: `${t} = ${v}, nên ${left ? `${n} ${s} ${v}` : `${v} ${s} ${n}`}.` };
    }, 2],
    [() => {   // Ba số
      const a = rnd(2, 10), b = rnd(0, a), plusFirst = Math.random() < 0.4;
      if (plusFirst) { const x = rnd(1, 6), y = rnd(1, Math.min(4, 10 - x)), z = rnd(0, x + y); return numQ({ text: `${x} + ${y} − ${z} = ?`, svg: chain(x, [`+ ${y}`, `− ${z}`], ['?', '?']), explain: `${x} + ${y} = ${x + y}, ${x + y} − ${z} = ${x + y - z}.` }, x + y - z); }
      const c = rnd(0, a - b);
      return numQ({ text: `${a} − ${b} − ${c} = ?`, svg: chain(a, [`− ${b}`, `− ${c}`], ['?', '?']), explain: `${a} − ${b} = ${a - b}, ${a - b} − ${c} = ${a - b - c}.` }, a - b - c);
    }, 2],
    [() => {   // Tranh → phép tính
      const [e] = pickOne(ITEMS), add = Math.random() < 0.5;
      const a = add ? rnd(1, 5) : rnd(3, 9), b = add ? rnd(1, Math.min(5, 10 - a)) : rnd(1, a - 1);
      const right = add ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${a - b}`;
      const wrongs = add ? [`${a} − ${b} = ${Math.max(a - b, 0)}`, `${a} + ${b} = ${a + b + 1}`, `${a + b} − ${b} = ${a}`]
        : [`${a} + ${b} = ${a + b}`, `${a} − ${b} = ${a - b + 1}`, `${a - b} + ${b} = ${a}`];
      const choices = shuffle([right, ...shuffle([...new Set(wrongs)].filter((w) => w !== right)).slice(0, 2)]);
      return { text: add ? 'Phép tính nào đúng với hình?' : 'Phép tính nào đúng với hình? (phần gạch chéo là bớt đi)', say: 'Phép tính nào đúng với hình?', svg: add ? twoGroups(a, b, e) : things(a, e, b), choices, answer: right, explain: add ? `Gộp ${a} và ${b}: ${right}.` : `Có ${a}, bớt ${b}: ${right}.` };
    }, 2],
    [() => { const add = Math.random() < 0.5, a = add ? rnd(1, 7) : rnd(3, 10), b = add ? rnd(1, 10 - a) : rnd(1, a - 1); const [text, pic] = (add ? pickOne(STORY_ADD) : pickOne(STORY_SUB))(a, b); return numQ({ text, svg: pic, explain: add ? `${a} + ${b} = ${a + b}.` : `${a} − ${b} = ${a - b}.` }, add ? a + b : a - b); }, 2],
  ]),
};

const PARTS_3 = [cong, tru, bang];
export const congTru10 = {
  id: 'l1-cong-tru-10', title: 'Cộng, trừ trong phạm vi 10', emoji: '➕', read: true,
  tips: ['Gộp lại, thêm vào → phép cộng. Bớt đi, còn lại → phép trừ.', 'a + 0 = a, a − 0 = a, a − a = 0.', 'Đổi chỗ hai số trong phép cộng, kết quả không đổi.'],
  parts: PARTS_3,
  make: mix(PARTS_3.map((p) => [p.make, 1])),
  game() {
    if (Math.random() < 0.5) { const [a, b, c] = plus(); return gq(`${a} + ${b}`, c, [1, 2]); }
    const [a, b, c] = minus();
    return gq(`${a} − ${b}`, c, [1, 2]);
  },
};

// ========== Chủ đề 2: Làm quen với một số hình phẳng ==========
const SHAPES = ['circle', 'square', 'tri', 'rect'];
const SNAME = { circle: 'hình tròn', square: 'hình vuông', tri: 'hình tam giác', rect: 'hình chữ nhật' };
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const SHAPE_OBJ = [['🕐', 'cái đồng hồ', 'circle'], ['🍪', 'cái bánh quy', 'circle'], ['📀', 'đĩa DVD', 'circle'], ['🛞', 'bánh xe', 'circle'],
  ['⚠️', 'biển báo', 'tri'], ['🍕', 'miếng bánh pi-za', 'tri'], ['📐', 'cái ê-ke', 'tri'],
  ['🖼️', 'khung tranh', 'rect'], ['📱', 'điện thoại', 'rect'], ['🚪', 'cánh cửa', 'rect'], ['📗', 'bìa sách', 'rect'],
  ['🧇', 'cái bánh quế', 'square'], ['🔲', 'viên gạch hoa', 'square']];

const hinhPhang = {
  id: 'l1-hinh-phang', title: 'Hình vuông, tròn, tam giác, chữ nhật', emoji: '🔺', read: true,
  tips: ['Hình tròn tròn xoe như cái đĩa.', 'Hình tam giác có 3 cạnh, như miếng bánh pi-za.', 'Hình vuông có 4 cạnh dài bằng nhau.', 'Hình chữ nhật có 2 cạnh dài và 2 cạnh ngắn, như cánh cửa.'],
  make: mix1([
    [() => {   // Chạm tất cả hình cùng loại
      const want = pickOne(SHAPES), n = rnd(2, 3);
      const types = shuffle([...Array(n).fill(want), ...shuffle(SHAPES.filter((t) => t !== want).flatMap((t) => [t, t])).slice(0, 8 - n)]);
      const correct = types.map((t, i) => `${i}:${t}`).filter((k) => k.endsWith(`:${want}`));
      return { kind: 'pick', text: `Chạm vào tất cả các ${SNAME[want]} rồi bấm Xong`, svg: flatField(types), pick: { multi: true, correct }, show: `${correct.length} ${SNAME[want]}`, explain: `Có ${correct.length} ${SNAME[want]}.` };
    }, 3],
    [() => {   // Đây là hình gì?
      const t = pickOne(SHAPES);
      return { text: 'Đây là hình gì?', svg: flatSvg(t, pickOne(COLORS)), choices: shuffle(SHAPES).map((x) => cap(SNAME[x])), answer: cap(SNAME[t]), explain: `Đây là ${SNAME[t]}.` };
    }, 2],
    [() => {   // Đồ vật có dạng hình gì?
      const [e, name, t] = pickOne(SHAPE_OBJ);
      return { text: `${cap(name)} ${e} có dạng hình gì?`, svg: emojiPic(e), choices: shuffle(SHAPES).map((x) => cap(SNAME[x])), answer: cap(SNAME[t]), explain: `${cap(name)} có dạng ${SNAME[t]}.` };
    }, 2],
    [() => {   // Đếm hình trong hình ghép
      const list = Array.from({ length: rnd(1, 2) }, () => ({ body: pickOne(['square', 'rect']), windows: rnd(0, 2) }));
      const count = { tri: list.length, square: list.filter((x) => x.body === 'square').length, rect: list.filter((x) => x.body === 'rect').length, circle: list.reduce((n, x) => n + x.windows, 0) };
      const t = pickOne(SHAPES);
      return numQ({ text: `Trong hình có mấy ${SNAME[t]}?`, svg: houses(list), explain: `Có ${count.tri} hình tam giác, ${count.square} hình vuông, ${count.rect} hình chữ nhật, ${count.circle} hình tròn.` }, count[t], 0, 6);
    }, 2],
    [() => {   // Quy luật dãy hình
      const unit = shuffle(SHAPES).slice(0, rnd(2, 3)).map((t, i) => ({ type: t, fill: COLORS[(i * 2 + 1) % COLORS.length] }));
      const len = unit.length * 3, k = rnd(unit.length, len - 1);
      const items = Array.from({ length: Math.min(len, 8) }, (_, i) => (i === Math.min(k, 7) ? '?' : unit[i % unit.length]));
      const ans = unit[Math.min(k, 7) % unit.length];
      const opts = shuffle(SHAPES.filter((t) => t !== ans.type)).slice(0, 2).map((t) => ({ type: t, fill: ans.fill })).concat(ans);
      const order = shuffle(opts);
      return { text: 'Hình thích hợp đặt vào dấu "?" là hình nào?', say: 'Hình thích hợp đặt vào chỗ trống là hình nào?', svg: shapeRow(items),
        choices: order.map((o, i) => ({ value: 'ABC'[i], label: 'ABC'[i], svg: flatSvg(o.type, o.fill) })), answer: 'ABC'[order.indexOf(ans)], explain: `Dãy hình lặp lại: ${unit.map((u) => SNAME[u.type]).join(', ')}.` };
    }, 2],
  ]),
  game() {
    const pool = [['🔺', 'hình tam giác'], ['🔵', 'hình tròn'], ['🟩', 'hình vuông']], [e, name] = pickOne(pool), n = rnd(1, 5);
    const list = shuffle([...Array(n).fill(e), ...Array.from({ length: rnd(2, 4) }, () => pickOne(pool.filter((p) => p[0] !== e))[0])]);
    return gq(list.join(''), n, [1, 2], `${list.join('')}: có mấy ${name}?`, `Có ${n} ${name}`);
  },
};

// ========== Chủ đề 4: Hình khối, vị trí ==========
const SOLID_OBJ = [['🎲', 'con xúc xắc', 'cube'], ['🧊', 'cục đá', 'cube'], ['🎁', 'hộp quà', 'cube'],
  ['📦', 'thùng các-tông', 'box'], ['🧱', 'viên gạch', 'box'], ['🧃', 'hộp sữa', 'box'], ['🧰', 'hộp đồ nghề', 'box']];
const KNAME = { cube: 'Khối lập phương', box: 'Khối hộp chữ nhật' };
const ANIMALS = [['🐰', 'thỏ'], ['🐢', 'rùa'], ['🐱', 'mèo'], ['🐶', 'cún'], ['🐥', 'gà con'], ['🐸', 'ếch'], ['🐼', 'gấu trúc']];
const TH = ['thứ nhất', 'thứ hai', 'thứ ba', 'thứ tư', 'thứ năm'];

const hinhKhoi = {
  id: 'l1-hinh-khoi', title: 'Hình khối và vị trí', emoji: '🧊', read: true,
  tips: ['Khối lập phương như con xúc xắc 🎲: các mặt đều là hình vuông.', 'Khối hộp chữ nhật như viên gạch 🧱, hộp sữa.', 'Trên – dưới, trước – sau, trái – phải: nhìn kỹ vị trí của từng đồ vật.'],
  make: mix1([
    [() => {   // Đây là khối gì?
      const cube = Math.random() < 0.5, s = rnd(70, 90);
      return { text: 'Đây là khối gì?', svg: svg(cube ? box(s, s, s, 150, 110, pickOne(COLORS)) : box(rnd(130, 160), rnd(50, 70), rnd(50, 70), 150, 110, pickOne(COLORS))), choices: [KNAME.cube, KNAME.box], answer: cube ? KNAME.cube : KNAME.box, explain: cube ? 'Các mặt đều là hình vuông → khối lập phương.' : 'Dài hơn, dẹt hơn → khối hộp chữ nhật.' };
    }, 2],
    [() => {   // Chạm khối lập phương
      const types = shuffle([...Array(rnd(2, 3)).fill('cube'), ...Array(3).fill('box')]);
      const body = types.map((t, i) => {
        const cx = 55 + (i % 3) * 95, cy = 62 + Math.floor(i / 3) * 100, s = rnd(42, 50);
        const inner = t === 'cube' ? box(s, s, s, cx, cy, COLORS[i]) : box(s + rnd(22, 30), s - rnd(16, 22), rnd(20, 30), cx, cy, COLORS[i]);
        return `<g data-k="${i}:${t}">${inner}<rect x="${cx - 47}" y="${cy - 50}" width="94" height="100" fill="transparent"/></g>`;
      }).join('');
      const correct = types.map((t, i) => `${i}:${t}`).filter((k) => k.endsWith(':cube'));
      return { kind: 'pick', text: 'Chạm vào tất cả các khối lập phương rồi bấm Xong', svg: svg(body, `0 0 300 ${types.length > 3 ? 215 : 115}`), pick: { multi: true, correct }, show: `${correct.length} khối lập phương`, explain: 'Khối lập phương nhìn vuông vức mọi phía, như con xúc xắc.' };
    }, 1],
    [() => {   // Đồ vật dạng khối gì
      const [e, name, t] = pickOne(SOLID_OBJ);
      return { text: `${cap(name)} ${e} có dạng khối gì?`, svg: emojiPic(e), choices: [KNAME.cube, KNAME.box], answer: KNAME[t], explain: `${cap(name)} có dạng ${KNAME[t].toLowerCase()}.` };
    }, 1],
    [() => {   // Đếm khối lập phương nhỏ
      const heights = [[...Array(rnd(2, 4))].map(() => rnd(1, 3))], total = heights[0].reduce((a, b) => a + b, 0);
      return numQ({ text: 'Có tất cả mấy khối lập phương nhỏ?', svg: cubeStack(heights), explain: `Đếm từng cột: ${heights[0].join(' + ')} = ${total}.` }, total, 1, 12);
    }, 2],
    [() => {   // Vị trí thứ mấy, ngay bên trái/phải
      const list = shuffle(ANIMALS).slice(0, rnd(3, 5)), k = rnd(0, list.length - 1), [e, name] = list[k], q = rnd(0, 1);
      if (q === 0) {
        const fromLeft = Math.random() < 0.6, pos = fromLeft ? k : list.length - 1 - k;
        return { text: `Từ ${fromLeft ? 'trái sang phải' : 'phải sang trái'}, con ${name} ${e} ở vị trí thứ mấy?`, svg: row(list.map((x) => x[0])), choices: TH.slice(0, list.length), answer: TH[pos], explain: `Đếm từ bên ${fromLeft ? 'trái' : 'phải'}: con ${name} ở vị trí ${TH[pos]}.` };
      }
      const right = k < list.length - 1 && (k === 0 || Math.random() < 0.5), j = right ? k + 1 : k - 1;
      return { text: `Con nào ở ngay bên ${right ? 'phải' : 'trái'} con ${name} ${e}?`, svg: row(list.map((x) => x[0])), choices: list.filter((_, i) => i !== k).map((x) => `${x[0]} ${cap(x[1])}`), answer: `${list[j][0]} ${cap(list[j][1])}`, explain: `Bên ${right ? 'phải' : 'trái'} con ${name} là con ${list[j][1]}.` };
    }, 3],
    [() => {   // Toa tàu: trước, sau, ở giữa
      const n = rnd(4, 5), k = rnd(2, n - 1), q = rnd(0, 2);
      const svgT = train(Array.from({ length: n }, (_, i) => String(i + 1)));
      if (q === 0) return numQ({ text: `Toa nào ở ngay trước toa ${k + 1}?`, say: `Toa số mấy ở ngay trước toa ${k + 1}?`, svg: svgT, explain: `Đầu tàu ở bên trái, toa ${k} ở ngay trước toa ${k + 1}.` }, k, 1, n);
      if (q === 1) return numQ({ text: `Toa nào ở ngay sau toa ${k - 1}?`, say: `Toa số mấy ở ngay sau toa ${k - 1}?`, svg: svgT, explain: `Toa ${k} ở ngay sau toa ${k - 1}.` }, k, 1, n);
      return numQ({ text: `Toa nào ở giữa toa ${k - 1} và toa ${k + 1}?`, say: `Toa số mấy ở giữa toa ${k - 1} và toa ${k + 1}?`, svg: svgT, explain: `Toa ${k} ở giữa.` }, k, 1, n);
    }, 2],
    [() => {   // Trên – dưới
      const [[e1, n1], [e2, n2]] = shuffle(ANIMALS).slice(0, 2), up = Math.random() < 0.5;
      if (Math.random() < 0.3) {
        const [pos, color] = pickOne([['trên cùng', 'Màu đỏ'], ['ở giữa', 'Màu vàng'], ['dưới cùng', 'Màu xanh']]);
        return { text: `Đèn ${pos} của đèn giao thông màu gì?`, svg: trafficLight(), choices: ['Màu đỏ', 'Màu vàng', 'Màu xanh'], answer: color, explain: 'Đèn giao thông: đỏ ở trên cùng, vàng ở giữa, xanh ở dưới cùng.' };
      }
      return { text: `Con gì ở ${up ? 'trên' : 'dưới'} bàn?`, svg: table(e1, e2), choices: [`${e1} ${cap(n1)}`, `${e2} ${cap(n2)}`], answer: up ? `${e1} ${cap(n1)}` : `${e2} ${cap(n2)}`, explain: `Con ${n1} ở trên bàn, con ${n2} ở dưới bàn.` };
    }, 2],
  ]),
  game() {
    const n = rnd(1, 5), list = shuffle([...Array(n).fill('🧊'), ...Array(rnd(2, 4)).fill('🧱')]);
    return gq(list.join(''), n, [1, 2], `${list.join('')}: có mấy cục đá khối lập phương 🧊?`, `Có ${n} khối 🧊`);
  },
};

// ========== Chủ đề 5: Ôn tập học kỳ 1 ==========
const onHk1 = {
  id: 'l1-on-hk1', title: 'Ôn tập học kỳ 1', emoji: '🏆', read: true,
  tips: ['Ôn lại: đếm, so sánh các số đến 10.', 'Cộng, trừ trong phạm vi 10.', 'Nhận biết hình phẳng, hình khối và vị trí.'],
  make: null,
  game() { return pickOne([so10, congTru10, congTru10, hinhPhang, hinhKhoi]).game(); },
};
onHk1.make = mix([[so10.make, 2], [congTru10.make, 3], [hinhPhang.make, 1], [hinhKhoi.make, 1],
  [L1(() => {   // Kết quả trên toa tàu: chọn toa có kết quả lớn nhất
    const ops = Array.from({ length: 3 }, anyOp);
    if (new Set(ops.map((o) => o[1])).size < 3) return onHk1.make.types[4]();
    const best = ops.reduce((a, b) => (b[1] > a[1] ? b : a));
    return { text: 'Toa tàu nào ghi phép tính có kết quả lớn nhất?', svg: train(ops.map((o) => o[0])), choices: ops.map((o) => o[0]), answer: best[0], explain: ops.map((o) => `${o[0]} = ${o[1]}`).join(', ') + '.' };
  }), 1]]);

export const LOP1_HK1 = [so10, hinhPhang, congTru10, hinhKhoi, onHk1];
