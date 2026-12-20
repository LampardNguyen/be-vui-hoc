// Hình minh họa Toán lớp 1 theo tranh SGK: đồ dùng học tập vẽ thật (đo độ dài), que tính bó chục,
// chim cánh cụt / bể cá mang số, tranh bài toán có lời, đồ vật mang phép tính, chuỗi tính.
import { svg, label, INK, COLORS } from './draw.js';

const r1 = (n) => Math.round(n * 10) / 10;
const S = `stroke="${INK}" stroke-width="2"`;
const box = (x, y, w, hgt, fill, rx = 4, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(w, 1))}" height="${r1(hgt)}" rx="${rx}" fill="${fill}" ${S}${extra}/>`;
const path = (d, fill) => `<path d="${d}" fill="${fill}" ${S}/>`;

// ========== Đồ dùng nằm ngang: đầu trái x, giữa y, dài w (px) ==========
export const TOOLS = {
  pencil: 'Bút chì', crayon: 'Bút sáp', pen: 'Bút mực', ruler: 'Thước kẻ', eraser: 'Cục tẩy',
  brush: 'Bút lông', toothbrush: 'Bàn chải đánh răng', screwdriver: 'Tua vít', case: 'Hộp bút',
};
export function tool(kind, x, y, w, color = '#ffd166') {
  switch (kind) {
    case 'pencil': {   // tẩy hồng – đai bạc – thân – đầu gỗ vót nhọn, ngòi chì
      const t = 20, top = y - t / 2, er = Math.min(12, w * 0.1), tip = Math.min(24, w * 0.2), bx = x + er + 5, bw = w - er - 5 - tip;
      return box(x, top, er + 3, t, '#f6a5b8', 4) + box(x + er, top, 5, t, '#b8c0cc', 0) + box(bx, top, bw, t, color, 0)
        + `<line x1="${r1(bx)}" y1="${y}" x2="${r1(bx + bw)}" y2="${y}" stroke="rgba(0,0,0,.18)" stroke-width="3"/>`
        + path(`M${r1(bx + bw)} ${top} L${r1(x + w)} ${y} L${r1(bx + bw)} ${top + t} Z`, '#f4d19b')
        + `<path d="M${r1(x + w - tip * 0.35)} ${r1(y - t * 0.17)} L${r1(x + w)} ${y} L${r1(x + w - tip * 0.35)} ${r1(y + t * 0.17)} Z" fill="${INK}"/>`;
    }
    case 'crayon': {   // thân tròn có giấy bọc, đầu hình nón ngắn
      const t = 22, top = y - t / 2, tip = Math.min(16, w * 0.2), bw = w - tip;
      return box(x, top, bw, t, color, 8) + `<rect x="${r1(x + bw * 0.18)}" y="${top + 3}" width="${r1(bw * 0.62)}" height="${t - 6}" fill="#fff" opacity=".55"/>`
        + path(`M${r1(x + bw)} ${top + 3} L${r1(x + w)} ${y} L${r1(x + bw)} ${top + t - 3} Z`, color);
    }
    case 'pen': {      // nắp có kẹp – thân – đầu ngòi bạc
      const t = 20, top = y - t / 2, cap = w * 0.38, nib = Math.min(22, w * 0.16);
      return box(x + cap - 2, top + 1, w - cap - nib + 2, t - 2, color, 4) + box(x, top, cap, t, '#3a5a9c', 9)
        + `<rect x="${r1(x + 8)}" y="${top - 4}" width="${r1(cap * 0.6)}" height="5" rx="2" fill="#b8c0cc" ${S}/>`
        + path(`M${r1(x + w - nib)} ${top + 3} L${r1(x + w)} ${y} L${r1(x + w - nib)} ${top + t - 3} Z`, '#d9dde6');
    }
    case 'ruler': {
      const t = 26, top = y - t / 2;
      let ticks = '';
      for (let i = 1; i < 10; i++) { const tx = x + (w * i) / 10; ticks += `<line x1="${r1(tx)}" y1="${top}" x2="${r1(tx)}" y2="${top + (i % 5 ? 7 : 12)}" stroke="${INK}" stroke-width="1.5"/>`; }
      return box(x, top, w, t, '#fff3c4', 3) + ticks;
    }
    case 'eraser': {   // nửa trắng + bao giấy xanh
      const t = 28, top = y - t / 2;
      return box(x, top, w, t, '#fff', 6) + box(x + w * 0.42, top, w * 0.58, t, '#4cc9f0', 0);
    }
    case 'brush': {    // cán gỗ – đai bạc – lông vẽ nhọn
      const head = w * 0.26, hdl = w - head;
      return box(x, y - 5, hdl - 10, 10, '#c98b5a', 5) + box(x + hdl - 12, y - 7, 14, 14, '#b8c0cc', 2)
        + path(`M${r1(x + hdl + 2)} ${y - 9} Q${r1(x + w - head * 0.3)} ${y - 9} ${r1(x + w)} ${y} Q${r1(x + w - head * 0.3)} ${y + 9} ${r1(x + hdl + 2)} ${y + 9} Z`, color);
    }
    case 'toothbrush': {   // đầu lông bên trái, cán bên phải
      const head = w * 0.24;
      let br = '';
      for (let bx = x + 4; bx < x + head - 2; bx += 5) br += `<line x1="${r1(bx)}" y1="${y - 20}" x2="${r1(bx)}" y2="${y - 5}" stroke="#4cc9f0" stroke-width="3.5"/>`;
      return box(x, y - 5, w, 10, color, 5) + br;
    }
    case 'screwdriver': {
      const hdl = w * 0.4;
      return box(x + hdl - 4, y - 3, w - hdl, 6, '#d9dde6', 2) + box(x + w - 6, y - 5, 6, 10, '#b8c0cc', 1) + box(x, y - 12, hdl, 24, '#f78c6b', 11);
    }
    case 'case': {     // hộp bút có khóa kéo, chấm bi
      const t = 40, top = y - t / 2;
      let dots = '';
      for (let dx = x + 14; dx < x + w - 8; dx += 22) dots += `<circle cx="${r1(dx)}" cy="${y - 7}" r="4" fill="#fff" opacity=".7"/><circle cx="${r1(dx + 11)}" cy="${y + 9}" r="4" fill="#fff" opacity=".7"/>`;
      return box(x, top, w, t, '#2ec4b6', 16) + dots + `<line x1="${x + 10}" y1="${top + t - 7}" x2="${r1(x + w - 10)}" y2="${top + t - 7}" stroke="${INK}" stroke-width="2" stroke-dasharray="3 2"/>`;
    }
    default: return '';
  }
}

// Thước cm: vạch 0 ở x0, mỗi cm u px, đỉnh thước ở y.
function cmRuler(x0, y, n, u) {
  let t = box(x0 - 12, y, n * u + 24, 46, '#fff3c4', 6);
  for (let i = 0; i <= n; i++) {
    const x = r1(x0 + i * u);
    t += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + (i % 5 ? 12 : 18)}" stroke="${INK}" stroke-width="2"/>${label(x0 + i * u, y + 32, i, n > 15 ? 10 : 13)}`;
    if (i < n) t += `<line x1="${r1(x0 + i * u + u / 2)}" y1="${y}" x2="${r1(x0 + i * u + u / 2)}" y2="${y + 7}" stroke="${INK}" stroke-width="1"/>`;
  }
  return t;
}

// Đo bằng thước: đồ vật đặt từ vạch 0 tới vạch cm.
export function onRuler(kind, cm, n = 12, color = pickColor()) {
  const x0 = 22, u = (300 - 2 * x0) / n, y = kind === 'case' ? 34 : 38;
  const guide = (x) => `<line x1="${r1(x)}" y1="${y - 18}" x2="${r1(x)}" y2="60" stroke="#e63946" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  return svg(tool(kind, x0, y, cm * u, color) + guide(x0) + guide(x0 + cm * u) + cmRuler(x0, 60, n, u), '0 8 300 102');
}
const pickColor = () => COLORS[Math.floor(Math.random() * 5)];

// Các đồ vật xếp hàng, đầu trái thẳng nhau, đặt tên A, B, C…; ruler = n → thêm thước cm ở dưới.
export function toolRows(items, n = 0) {
  const x0 = 40, max = Math.max(...items.map((it) => it.cm)), u = (300 - x0 - 16) / (n || max), gap = 44;
  let t = '';
  items.forEach((it, i) => {
    const y = 24 + i * gap;
    t += label(16, y, it.name ?? 'ABCDE'[i], it.name ? 13 : 18) + tool(it.kind, x0, y, it.cm * u, it.color ?? COLORS[i % 5]);
  });
  const hgt = 24 + items.length * gap;
  if (n) {
    t += `<line x1="${x0}" y1="6" x2="${x0}" y2="${hgt}" stroke="#e63946" stroke-width="1.5" stroke-dasharray="3 3"/>` + cmRuler(x0, hgt, n, u);
    return svg(t, `0 0 300 ${hgt + 50}`);
  }
  return svg(t, `0 0 300 ${hgt - 14}`);
}

// Ước lượng: đồ vật to, mũi tên hai đầu chỉ chiều cần đo.
const EST_W = { case: 250, ruler: 250, pen: 190, pencil: 200, crayon: 120, eraser: 70, brush: 210, toothbrush: 200, screwdriver: 190 };
export function estimate(kind) {
  const w = EST_W[kind], x = (300 - w) / 2, ay = 62;
  const head = (px, dir) => `<path d="M${r1(px)} ${ay} l${dir * 9} -6 v12 Z" fill="${INK}"/>`;
  return svg(tool(kind, x, 28, w, '#f78c6b') + `<line x1="${r1(x + 4)}" y1="${ay}" x2="${r1(x + w - 4)}" y2="${ay}" stroke="${INK}" stroke-width="2"/>${head(x, 1)}${head(x + w, -1)}`, '0 0 300 74');
}

// Hộp bút dài box cm và các đồ vật (cùng tỉ lệ) ghi số đo.
export function pencilBox(boxCm, items) {
  const u = 8, x0 = 34;
  let t = tool('case', x0, 26, boxCm * u) + `<line x1="${x0}" y1="54" x2="${x0 + boxCm * u}" y2="54" stroke="${INK}" stroke-width="2"/>${label(x0 + (boxCm * u) / 2, 66, `${boxCm} cm`, 15)}`;
  items.forEach((it, i) => {
    const y = 96 + i * 40;
    t += label(14, y, 'ABC'[i], 18) + tool(it.kind, x0, y, it.cm * u, COLORS[(i + 1) % 5]) + label(x0 + it.cm * u + 26, y, `${it.cm} cm`, 13);
  });
  return svg(t, `0 0 300 ${86 + items.length * 40}`);
}

// Hai băng giấy thẳng đầu trái: phần dài hơn tô nét đứt có dấu ?.
export function diffStrips(a, b, ca = 'xanh', cb = 'đỏ') {
  const x0 = 16, u = 250 / Math.max(a, b), fill = { xanh: '#4cc9f0', đỏ: '#f78c6b', vàng: '#ffd166' };
  const [lo, hi] = a > b ? [b, a] : [a, b];
  const name = (y, t) => `<text x="${x0}" y="${y}" font-size="14" dominant-baseline="middle" fill="${INK}">${t}</text>`;
  let t = name(12, `Băng ${ca}: ${a} cm`) + box(x0, 22, a * u, 30, fill[ca], 4) + name(70, `Băng ${cb}: ${b} cm`) + box(x0, 80, b * u, 30, fill[cb], 4);
  const yQ = a > b ? 80 : 22;
  t += `<rect x="${r1(x0 + lo * u)}" y="${yQ}" width="${r1((hi - lo) * u)}" height="30" rx="4" fill="#fff" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>${label(x0 + ((lo + hi) / 2) * u, yQ + 16, '?', 20, '#e63946')}`;
  t += `<line x1="${r1(x0 + lo * u)}" y1="18" x2="${r1(x0 + lo * u)}" y2="116" stroke="#e63946" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  return svg(t, '0 0 300 118');
}

// Đứng cạnh nhau trên mặt đất, có ghi chiều cao: list [{ e, cm }].
export function standing(list) {
  const max = Math.max(...list.map((p) => p.cm)), w = 300 / list.length, ground = 150;
  let t = `<line x1="0" y1="${ground}" x2="300" y2="${ground}" stroke="${INK}" stroke-width="3"/>`;
  list.forEach((p, i) => {
    const x = w * i + w / 2, s = r1((110 * p.cm) / max);
    t += label(x, ground - s * 0.5, p.e, s) + label(x, ground - s - 10, `${p.cm} cm`, 14, '#1b6f8f') + label(x, ground + 18, 'ABCD'[i], 16);
  });
  return svg(t, '0 0 300 172');
}

// Một đồ vật vẽ to (emoji) để bé nhìn rõ hình dạng.
export const emojiPic = (e) => svg(label(150, 52, e, 84), '0 0 300 100');

// ========== Số đến 100 ==========
// Que tính: c bó chục + u que lẻ; crossC/crossU bó/que cuối bị gạch (phần bớt đi).
function bundleBody(c, u, x0 = 0, y0 = 0, crossC = 0, crossU = 0) {
  let t = '';
  const X = (x, y, w) => `<path d="M${x - 2} ${y + 4} L${x + w + 2} ${y + 86} M${x + w + 2} ${y + 4} L${x - 2} ${y + 86}" stroke="#e63946" stroke-width="4"/>`;
  for (let i = 0; i < c; i++) {
    const x = x0 + i * 40;
    for (let k = 0; k < 10; k++) t += `<rect x="${x + k * 3}" y="${y0 + 4}" width="4" height="82" rx="2" fill="#f4a261" stroke="#b5651d" stroke-width=".8"/>`;
    t += `<rect x="${x - 2}" y="${y0 + 38}" width="36" height="9" rx="3" fill="#e63946"/>`;
    if (i >= c - crossC) t += X(x, y0, 32);
  }
  const xu = x0 + c * 40 + (c ? 10 : 0);
  for (let i = 0; i < u; i++) {
    t += `<rect x="${xu + i * 14}" y="${y0 + 4}" width="7" height="82" rx="3" fill="#ffd166" stroke="#b5651d" stroke-width="1"/>`;
    if (i >= u - crossU) t += X(xu + i * 14 - 3, y0, 13);
  }
  return [t, xu + u * 14 + 4];
}
export function bundles(c, u, crossC = 0, crossU = 0) {
  const [t, w] = bundleBody(c, u, 4, 0, crossC, crossU);
  return svg(t, `0 0 ${Math.max(w, 120)} 92`);
}
// Nhiều hàng que tính, mỗi hàng có nhãn (so sánh, cộng nhẩm).
export function bundleRows(nums, names = []) {
  let t = '', W = 120;
  nums.forEach((n, i) => {
    const [b, w] = bundleBody(Math.floor(n / 10), n % 10, 40, i * 100);
    t += b + label(18, i * 100 + 46, names[i] ?? '', 20);
    W = Math.max(W, w);
  });
  return svg(t, `0 0 ${W} ${nums.length * 100 - 8}`);
}

// Bảng Chục | Đơn vị.
export function pvTable(c, u) {
  const cell = (x, y, t, fill) => box(x, y, 90, 44, fill, 0) + label(x + 45, y + 23, t, t.length > 3 ? 16 : 24);
  return svg(cell(60, 4, 'Chục', '#ffe5a0') + cell(150, 4, 'Đơn vị', '#c8f0d8') + cell(60, 48, String(c), '#fff') + cell(150, 48, String(u), '#fff'), '0 0 300 96');
}

// Chim cánh cụt mang số (k → chạm được).
function penguin(x, y, n, k) {
  const body = `<ellipse cx="${x}" cy="${y}" rx="25" ry="34" fill="${INK}"/><ellipse cx="${x}" cy="${y + 6}" rx="18" ry="25" fill="#fff" class="${k === undefined ? '' : 'vis'}" stroke="#fff" stroke-width="2"/>
    <circle cx="${x - 7}" cy="${y - 20}" r="3" fill="#fff"/><circle cx="${x + 7}" cy="${y - 20}" r="3" fill="#fff"/>
    <path d="M${x - 5} ${y - 13} L${x + 5} ${y - 13} L${x} ${y - 7} Z" fill="#f4a261"/>
    <ellipse cx="${x - 10}" cy="${y + 34}" rx="8" ry="4" fill="#f4a261"/><ellipse cx="${x + 10}" cy="${y + 34}" rx="8" ry="4" fill="#f4a261"/>${label(x, y + 9, n, 19, '#e63946')}`;
  return k === undefined ? body : `<g data-k="${k}">${body}<rect x="${x - 30}" y="${y - 38}" width="60" height="78" fill="transparent"/></g>`;
}
export function penguins(nums, tap = true) {
  const w = 300 / Math.max(nums.length, 3), x0 = (300 - w * nums.length) / 2;
  return svg(nums.map((n, i) => penguin(x0 + w * i + w / 2, 42, n, tap ? i : undefined)).join(''), '0 0 300 82');
}

// Dãy hạt số ('?' tô vàng).
export function beads(vals) {
  const w = 300 / vals.length;
  let t = `<path d="M0 40 ${vals.map((_, i) => `Q${r1(w * i + w / 4)} ${i % 2 ? 54 : 26} ${r1(w * i + w / 2)} 40`).join(' ')} L300 40" fill="none" stroke="#b8c0cc" stroke-width="3"/>`;
  vals.forEach((v, i) => {
    const x = w * i + w / 2, q = v === '?';
    t += `<circle cx="${r1(x)}" cy="40" r="${Math.min(23, w / 2 - 2)}" fill="${q ? '#ffd166' : ['#ffd6e0', '#d0f4de', '#cde7ff'][i % 3]}" ${S}/>${label(x, 41, v, String(v).length > 2 ? 15 : 20, q ? '#e63946' : INK)}`;
  });
  return svg(t, '0 10 300 60');
}

// Bể cá có các số trên bong bóng (chạm được).
const SPOTS = [[70, 70], [130, 52], [195, 64], [245, 92], [60, 128], [120, 150], [185, 140], [240, 150]];
export function fishBowl(nums) {
  let t = `<path d="M70 18 L230 18 Q300 80 260 170 Q240 200 150 200 Q60 200 40 170 Q0 80 70 18 Z" fill="#e0f4ff" ${S}/>
    <path d="M30 60 Q150 74 270 60 Q300 150 250 182 Q150 210 50 182 Q4 150 30 60 Z" fill="#a8dcf5"/>${label(150, 102, '🐠', 40)}${label(96, 186, '🌿', 26)}${label(214, 186, '🌿', 26)}`;
  nums.forEach((n, i) => {
    const [x, y] = SPOTS[i];
    t += `<g data-k="${i}"><circle cx="${x}" cy="${y}" r="22" fill="#fff" class="vis" stroke="#7fb3d5" stroke-width="2"/>${label(x, y + 1, n, 18)}</g>`;
  });
  return svg(t, '0 10 300 200');
}

// ========== Cộng, trừ trong phạm vi 100 ==========
// Tranh bài toán: nền + người/vật kèm thẻ ghi số; khung ? ? ? = ? như SGK.
const BG = {
  lake: `<rect width="300" height="150" fill="#e8f6ff"/><ellipse cx="150" cy="112" rx="150" ry="36" fill="#7fc8f8"/>`,
  garden: `<rect width="300" height="150" fill="#eaf8e6"/><rect y="108" width="300" height="42" fill="#a7d98b"/>`,
  yard: `<rect width="300" height="150" fill="#fff6e6"/><rect y="108" width="300" height="42" fill="#f0d3a3"/>`,
};
export function scene(bg, actors, frame = true) {
  const w = 300 / actors.length;
  let t = BG[bg];
  actors.forEach((a, i) => {
    const x = w * i + w / 2;
    t += label(x, 86, a.e, a.size ?? 54);
    if (a.tag) t += `<rect x="${r1(x - 44)}" y="10" width="88" height="28" rx="14" fill="#fff" ${S}/>${label(x, 25, a.tag, a.tag.length > 9 ? 12 : 14)}`;
  });
  if (frame) {
    t += ['?', '?', '?', '=', '?'].map((c, i) => `<rect x="${78 + i * 30}" y="158" width="26" height="28" rx="5" fill="${c === '=' ? '#fff' : '#ffe5a0'}" stroke="#4cc9f0" stroke-width="2"/>${label(91 + i * 30, 173, c, 16, '#1b6f8f')}`).join('');
    return svg(t, '0 0 300 190');
  }
  return svg(t, '0 0 300 150');
}

// Đồ vật mang phép tính (chạm được nếu tap): kind = emoji to.
export function tagged(emoji, exprs, tap = true) {
  const w = 300 / exprs.length;
  return svg(exprs.map((e, i) => {
    const x = w * i + w / 2;
    const inner = `${label(x, 46, emoji, 62)}<rect x="${r1(x - 42)}" y="84" width="84" height="30" rx="10" fill="#fff" class="vis" ${S}/>${label(x, 100, e, 16)}${exprs.length > 1 ? label(x, 130, 'ABCD'[i], 15) : ''}`;
    return tap ? `<g data-k="${i}">${inner}<rect x="${r1(x - w / 2)}" y="0" width="${r1(w)}" height="140" fill="transparent"/></g>` : inner;
  }).join(''), '0 0 300 140');
}

// Chuỗi tính: start → (op) → ? → (op) → ?; vals = các ô sau start ('?' hoặc số).
export function chain(start, ops, vals, emoji = '🤖') {
  const n = ops.length + 1, w = 300 / n;
  let t = '';
  [start, ...vals].forEach((v, i) => {
    const x = w * i + w / 2;
    t += `${label(x, 30, emoji, 34)}<rect x="${r1(x - 28)}" y="52" width="56" height="40" rx="10" fill="${v === '?' ? '#ffd166' : '#fff'}" ${S}/>${label(x, 73, v, 22, v === '?' ? '#e63946' : INK)}`;
    if (i < ops.length) {
      const ax = x + 30, bx = x + w - 30;
      t += `<line x1="${r1(ax)}" y1="72" x2="${r1(bx - 6)}" y2="72" stroke="#4cc9f0" stroke-width="3"/><path d="M${r1(bx)} 72 l-9 -6 v12 Z" fill="#4cc9f0"/>${label((ax + bx) / 2, 56, ops[i], 15, '#1b6f8f')}`;
    }
  });
  return svg(t, '0 0 300 100');
}
