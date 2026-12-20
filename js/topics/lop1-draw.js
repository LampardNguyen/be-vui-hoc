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
      ${label(x + 28, 56, c, 26)}<circle cx="${x + 14}" cy="88" r="8" fill="${INK}"/><circle cx="${x + 42}" cy="88" r="8" fill="${INK}"/>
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
