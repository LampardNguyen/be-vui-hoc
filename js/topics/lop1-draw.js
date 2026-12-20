// Hình SVG riêng cho Toán lớp 1: đồ vật để đếm, xúc xắc, đoàn tàu số, que tính, thẻ chạm được.
import { svg, label, INK, COLORS } from './draw.js';

const CELL = 56;
const r1 = (n) => Math.round(n * 10) / 10;

// Đồ vật xếp hàng 5 (như khung mười ô) cho dễ đếm; `cross` đồ vật cuối bị gạch chéo (phần bớt đi).
function grid(n, emoji, x0 = 0, y0 = 0, cross = 0, cols = 5) {
  let body = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + (i % cols) * CELL + CELL / 2, y = y0 + Math.floor(i / cols) * CELL + CELL / 2;
    body += label(x, y + 2, emoji, 38);
    if (i >= n - cross) body += `<path d="M${x - 20} ${y - 20} L${x + 20} ${y + 20} M${x + 20} ${y - 20} L${x - 20} ${y + 20}" stroke="#e63946" stroke-width="5"/>`;
  }
  return body;
}
const rowsOf = (n, cols = 5) => Math.max(1, Math.ceil(n / cols));

// Một nhóm đồ vật (n = 0 → khay trống).
export function things(n, emoji, cross = 0) {
  const w = Math.min(Math.max(n, 1), 5) * CELL, hgt = rowsOf(n) * CELL;
  const body = n ? grid(n, emoji, 0, 0, cross) : `<rect x="6" y="6" width="${CELL * 3 - 12}" height="${CELL - 12}" rx="12" fill="#fff" stroke="#c9cfdb" stroke-width="3" stroke-dasharray="6 6"/>`;
  return svg(body, `0 0 ${n ? w : CELL * 3} ${hgt}`);
}

// Hai nhóm trong hai khung (gộp, so sánh): mỗi khung tối đa 3 cột.
export function twoGroups(a, b, ea, eb = ea) {
  const cols = 3, w = cols * CELL + 16, hgt = Math.max(rowsOf(a, cols), rowsOf(b, cols)) * CELL + 16;
  const frame = (x) => `<rect x="${x}" y="2" width="${w - 4}" height="${hgt - 4}" rx="16" fill="#fff" stroke="#c9cfdb" stroke-width="3"/>`;
  return svg(frame(2) + grid(a, ea, 8, 8, 0, cols) + frame(w + 22) + grid(b, eb, w + 28, 8, 0, cols), `0 0 ${2 * w + 24} ${hgt}`);
}

// Hai hàng ghép cặp từng cái một (nhiều hơn, ít hơn, bằng nhau).
export function pairRows(a, b, ea, eb) {
  const n = Math.max(a, b), w = n * CELL;
  let body = '';
  for (let i = 0; i < n; i++) {
    const x = i * CELL + CELL / 2;
    if (i < a) body += label(x, 30, ea, 38);
    if (i < b) body += label(x, 110, eb, 38);
    if (i < a && i < b) body += `<line x1="${x}" y1="56" x2="${x}" y2="84" stroke="#c9cfdb" stroke-width="3" stroke-dasharray="4 5"/>`;
  }
  return svg(body, `0 0 ${Math.max(w, CELL * 3)} 140`);
}

// Hai hàng không ghép cặp, có nhãn A / B (bé tự đếm).
export function twoRows(a, b, ea, eb) {
  const w = Math.max(a, b) * CELL + 50;
  return svg(`${label(18, 30, 'A', 24)}${grid(a, ea, 40, 2, 0, 10)}${label(18, 100, 'B', 24)}${grid(b, eb, 40, 72, 0, 10)}`, `0 0 ${w} 130`);
}

// Mặt xúc xắc 1–6 chấm (n = 0 → mặt trống).
const PIPS = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
function die(n, x) {
  return `<rect x="${x + 4}" y="4" width="92" height="92" rx="18" fill="#fff3c4" stroke="${INK}" stroke-width="3"/>` +
    (PIPS[n] || []).map(([c, r]) => `<circle cx="${x + 24 + c * 26}" cy="${24 + r * 26}" r="9" fill="#e63946"/>`).join('');
}
export const dice = (...ns) => svg(ns.map((n, i) => die(n, i * 110)).join(''), `0 0 ${ns.length * 110 - 10} 100`);

// Đoàn tàu: đầu tàu + các toa ghi số, toa '?' tô vàng.
export function train(cars) {
  let body = `<rect x="4" y="30" width="56" height="50" rx="10" fill="#e63946" stroke="${INK}" stroke-width="3"/><rect x="14" y="12" width="22" height="22" rx="4" fill="${INK}"/>
    <circle cx="20" cy="88" r="9" fill="${INK}"/><circle cx="46" cy="88" r="9" fill="${INK}"/>`;
  cars.forEach((c, i) => {
    const x = 70 + i * 62, blank = c === '?';
    body += `<rect x="${x}" y="30" width="56" height="50" rx="8" fill="${blank ? '#ffd166' : COLORS[(i + 2) % COLORS.length]}" stroke="${INK}" stroke-width="3"/>
      ${label(x + 28, 56, c, c.length > 3 ? 15 : 26)}<circle cx="${x + 14}" cy="88" r="8" fill="${INK}"/><circle cx="${x + 42}" cy="88" r="8" fill="${INK}"/>
      <line x1="${x - 6}" y1="60" x2="${x}" y2="60" stroke="${INK}" stroke-width="4"/>`;
  });
  return svg(body, `0 0 ${74 + cars.length * 62} 100`);
}

// Que tính chia 2 nhóm (nhóm sau có thể giấu bằng dấu ?).
export function sticks(a, b, hideB = false) {
  const stick = (x, c) => `<rect x="${x}" y="10" width="10" height="90" rx="5" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
  let body = '';
  for (let i = 0; i < a; i++) body += stick(10 + i * 22, '#f4a261');
  const xb = 10 + a * 22 + 30;
  if (hideB) body += `<rect x="${xb - 6}" y="6" width="${Math.max(b, 2) * 22 + 2}" height="98" rx="12" fill="#e7ecf7" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/>${label(xb + Math.max(b, 2) * 11 - 6, 55, '?', 36)}`;
  else for (let i = 0; i < b; i++) body += stick(xb + i * 22, '#4cc9f0');
  return svg(body, `0 0 ${xb + Math.max(b, 2) * 22 + 6} 110`);
}

// Thẻ chữ chạm được (dạng 'pick'): data-k = chỉ số thẻ.
export function cards(list, cols = 4) {
  const w = 300 / cols, hgt = 64;
  const body = list.map((t, i) => {
    const x = (i % cols) * w, y = Math.floor(i / cols) * (hgt + 10);
    return `<g data-k="${i}"><rect x="${r1(x + 4)}" y="${y + 4}" width="${r1(w - 8)}" height="${hgt}" rx="14" fill="#fff" stroke="#c9cfdb" stroke-width="3" class="vis"/>${label(x + w / 2, y + 4 + hgt / 2, t, String(t).length > 4 ? 20 : 28)}</g>`;
  }).join('');
  return svg(body, `0 0 300 ${Math.ceil(list.length / cols) * (hgt + 10) + 2}`);
}

// ---------- Hình phẳng đứng thẳng (không xoay) cho lớp 1 ----------
// type: circle | square | tri | rect. Trả về chuỗi hình tại tâm (cx, cy), cỡ s.
export function flat(type, cx, cy, s, fill, cls = '') {
  const st = `fill="${fill}" stroke="${INK}" stroke-width="3"${cls ? ` class="${cls}"` : ''}`, h2 = s / 2;
  if (type === 'circle') return `<circle cx="${cx}" cy="${cy}" r="${r1(h2 * 0.9)}" ${st}/>`;
  if (type === 'square') return `<rect x="${r1(cx - h2 * 0.8)}" y="${r1(cy - h2 * 0.8)}" width="${r1(s * 0.8)}" height="${r1(s * 0.8)}" ${st}/>`;
  if (type === 'rect') return `<rect x="${r1(cx - h2)}" y="${r1(cy - h2 * 0.5)}" width="${s}" height="${r1(h2)}" ${st}/>`;
  return `<polygon points="${cx},${r1(cy - h2 * 0.85)} ${r1(cx + h2 * 0.95)},${r1(cy + h2 * 0.75)} ${r1(cx - h2 * 0.95)},${r1(cy + h2 * 0.75)}" ${st}/>`;
}
export const flatSvg = (type, fill) => svg(flat(type, 50, 50, 80, fill), '0 0 100 100');

// Bãi hình chạm được (dạng 'pick'), data-k = 'i:type'; chọn thì hình đổi màu (.vis).
export function flatField(types) {
  const cols = 4, cw = 75, ch = 80;
  const body = types.map((t, i) => {
    const cx = (i % cols) * cw + cw / 2, cy = Math.floor(i / cols) * ch + ch / 2, s = t === 'rect' ? 66 : 56;
    return `<g data-k="${i}:${t}">${flat(t, cx, cy, s, COLORS[(i * 2) % COLORS.length], 'vis')}<rect x="${cx - cw / 2}" y="${cy - ch / 2}" width="${cw}" height="${ch}" fill="transparent"/></g>`;
  }).join('');
  return svg(body, `0 0 300 ${Math.ceil(types.length / cols) * ch}`);
}

// Dãy hình theo quy luật, ô '?' là chỗ trống: items = [{ type, fill } | '?'].
export function shapeRow(items) {
  const body = items.map((it, i) => (it === '?'
    ? `<rect x="${i * 62 + 8}" y="8" width="46" height="46" rx="10" fill="#fff3c4" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>${label(i * 62 + 31, 32, '?', 30)}`
    : flat(it.type, i * 62 + 31, 31, 48, it.fill))).join('');
  return svg(body, `0 0 ${items.length * 62} 62`);
}

// Hình ghép như trong sách: dãy nhà (mái tam giác, thân vuông/chữ nhật, cửa sổ tròn) — đếm từng loại hình.
export function houses(list) {
  // list: [{ roof: 'tri', body: 'square'|'rect', windows: 0–2 }]
  let body = '';
  list.forEach((hs, i) => {
    const cx = 60 + i * 110;
    body += flat('tri', cx, 52, 92, COLORS[(i * 3) % COLORS.length]);
    body += hs.body === 'square' ? flat('square', cx, 118, 90, '#4cc9f0') : flat('rect', cx, 118, 96, '#90be6d');
    for (let w = 0; w < hs.windows; w++) body += flat('circle', cx + (hs.windows === 1 ? 0 : w ? 18 : -18), 118, 26, '#ffd166');
  });
  return svg(body, `0 0 ${list.length * 110 + 10} 160`);
}

// Hàng đồ vật/con vật từ trái sang phải (hỏi vị trí), có mũi tên chỉ hướng.
export function row(emojis) {
  const body = emojis.map((e, i) => label(i * 64 + 32, 40, e, 44)).join('') +
    `${label(22, 86, 'Trái', 16)}${label(emojis.length * 64 - 22, 86, 'Phải', 16)}<line x1="48" y1="86" x2="${emojis.length * 64 - 52}" y2="86" stroke="#c9cfdb" stroke-width="3" stroke-dasharray="6 6"/>`;
  return svg(body, `0 0 ${emojis.length * 64} 100`);
}

// Cái bàn: một đồ vật trên bàn, một đồ vật dưới gầm bàn.
export function table(top, under) {
  return svg(`<rect x="40" y="70" width="220" height="16" rx="6" fill="#c68b59" stroke="${INK}" stroke-width="3"/>
    <rect x="56" y="86" width="14" height="96" fill="#c68b59" stroke="${INK}" stroke-width="3"/><rect x="230" y="86" width="14" height="96" fill="#c68b59" stroke="${INK}" stroke-width="3"/>
    ${label(150, 44, top, 48)}${label(150, 150, under, 48)}`, '0 0 300 190');
}

// Đèn giao thông: đỏ trên, vàng giữa, xanh dưới.
export const trafficLight = () => svg(`<rect x="110" y="6" width="80" height="210" rx="20" fill="${INK}"/>
  <circle cx="150" cy="44" r="26" fill="#e63946"/><circle cx="150" cy="111" r="26" fill="#ffd166"/><circle cx="150" cy="178" r="26" fill="#06d6a0"/>`, '60 0 180 222');

// ---------- Học kỳ 2 ----------
// Túi 10 quả (chục) + quả lẻ (đơn vị).
export function tens(c, u, emoji = '🍅') {
  let body = '';
  for (let i = 0; i < c; i++) {
    const x = (i % 5) * 60 + 4, y = Math.floor(i / 5) * 70 + 4;
    body += `<path d="M${x + 10} ${y + 14} q20 -16 40 0 l4 44 q-24 10 -48 0 Z" fill="#e7f5ff" stroke="${INK}" stroke-width="2.5"/>${label(x + 30, y + 30, emoji, 22)}${label(x + 30, y + 50, '10', 15)}`;
  }
  const y0 = Math.ceil(c / 5) * 70 + 8;
  for (let i = 0; i < u; i++) body += label((i % 9) * 33 + 18, y0 + 20, emoji, 26);
  return svg(body, `0 0 300 ${y0 + (u ? 44 : 0)}`);
}

// Mảnh bảng số 1–100: 3 hàng × 4 cột bắt đầu từ start, ô hole hiện '?'.
export function numGrid(start, hole) {
  let body = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const v = start + r * 10 + c, x = c * 72 + 6, y = r * 52 + 4, q = v === hole;
    body += `<rect x="${x}" y="${y}" width="68" height="48" rx="8" fill="${q ? '#ffd166' : '#fff'}" stroke="${INK}" stroke-width="2"/>${label(x + 34, y + 25, q ? '?' : v, 24)}`;
  }
  return svg(body, '0 0 300 162');
}

// Băng/bút dài ngắn (ngang) hoặc cây cao thấp (dọc), nhãn A, B, C…
export function bars(lens, vertical = false) {
  const names = 'ABCD';
  if (vertical) {
    const body = lens.map((l, i) => {
      const x = i * 75 + 37, top = 170 - l * 14;
      return `<rect x="${x - 6}" y="${top + 16}" width="12" height="${170 - top - 16}" fill="#a0522d" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="${top + 10}" r="22" fill="#90be6d" stroke="${INK}" stroke-width="2"/>${label(x, 190, names[i], 18)}`;
    }).join('');
    return svg(`<line x1="0" y1="170" x2="${lens.length * 75}" y2="170" stroke="${INK}" stroke-width="3"/>${body}`, `0 0 ${lens.length * 75} 202`);
  }
  const body = lens.map((l, i) => {
    const y = i * 44 + 8;
    return `${label(14, y + 16, names[i], 18)}<rect x="32" y="${y}" width="${l * 22}" height="30" rx="15" fill="${COLORS[(i * 2) % COLORS.length]}" stroke="${INK}" stroke-width="2.5"/>`;
  }).join('');
  return svg(body, `0 0 ${Math.max(...lens) * 22 + 40} ${lens.length * 44 + 6}`);
}

// Băng giấy trên lưới ô vuông 1 cm.
export function stripGrid(len, cols = Math.max(len + 2, 8)) {
  const s = 300 / cols;
  let body = '';
  for (let i = 0; i <= cols; i++) body += `<line x1="${r1(i * s)}" y1="0" x2="${r1(i * s)}" y2="${r1(s * 3)}" stroke="#c9cfdb" stroke-width="1.5"/>`;
  for (let j = 0; j <= 3; j++) body += `<line x1="0" y1="${r1(j * s)}" x2="300" y2="${r1(j * s)}" stroke="#c9cfdb" stroke-width="1.5"/>`;
  body += `<rect x="${r1(s)}" y="${r1(s)}" width="${r1(len * s)}" height="${r1(s)}" fill="#f78c6b" stroke="${INK}" stroke-width="2.5"/>`;
  return svg(body + label(s / 2, s * 0.5, '1 cm', 9), `0 0 300 ${r1(s * 3)}`);
}
