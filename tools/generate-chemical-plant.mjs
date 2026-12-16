// Generate an isometric illustration of a generic chemical plant.
import { mkdir, writeFile } from 'node:fs/promises';

const art = [];
let drawing = art;
const project = ([x, y, z]) => [265 + (x - y) * Math.sqrt(3) / 2, 110 + (x + y) / 2 - z];
const n = value => Number(value.toFixed(2));
const point = p => project(p).map(n).join(',');
const path = (d, fill = 'none', stroke = '#8daab8', width = 1.4, extra = '') =>
  drawing.push('<path d="' + d + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '" ' + extra + '/>');
const polygon = (points, fill, stroke = '#7896a6') =>
  drawing.push('<polygon points="' + points.map(point).join(' ') + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.3"/>');
const line = (points, stroke = '#94afbd', width = 1.3, extra = '') =>
  path('M' + points.map(point).join(' L'), 'none', stroke, width, extra);
const ellipse = (cx, cy, rx, ry, fill, stroke = '#93aebc', width = 1.3) =>
  drawing.push('<ellipse cx="' + n(cx) + '" cy="' + n(cy) + '" rx="' + n(rx) + '" ry="' + n(ry) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '"/>');

function box(x, y, z, w, d, h) {
  polygon([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]], '#3e5060');
  polygon([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]], '#344451');
  polygon([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], '#526575');
}

function cylinder(x, y, z, r, h, bands = []) {
  const [cx, top] = project([x, y, z + h]);
  const [, bottom] = project([x, y, z]);
  const rx = r * Math.sqrt(1.5);
  const ry = r / Math.sqrt(2);
  const arc = (at, sweep) => 'A' + n(rx) + ' ' + n(ry) + ' 0 0 ' + sweep + ' ' + n(cx + rx) + ' ' + n(at);
  path('M' + n(cx - rx) + ' ' + n(top) + ' L' + n(cx - rx) + ' ' + n(bottom) + ' ' +
    arc(bottom, 0) + ' L' + n(cx + rx) + ' ' + n(top) +
    ' A' + n(rx) + ' ' + n(ry) + ' 0 0 0 ' + n(cx - rx) + ' ' + n(top) + ' Z', 'url(#steel)');
  for (const offset of bands) {
    const at = bottom - offset;
    path('M' + n(cx - rx) + ' ' + n(at) + ' ' + arc(at, 0), 'none', '#a4bdc8', 1.1);
  }
  ellipse(cx, top, rx, ry, '#718999');
  ellipse(cx, top, rx * .77, ry * .77, 'none', '#95adba', .8);
}

function pipe(points, width = 5) {
  line(points, '#293946', width + 2, 'stroke-linejoin="round" stroke-linecap="round"');
  line(points, '#7896a7', width, 'stroke-linejoin="round" stroke-linecap="round"');
  line(points, '#a0b9c5', Math.max(1, width / 4), 'stroke-linejoin="round" stroke-linecap="round" opacity=".65"');
}

function ladder(x, y, z, h) {
  line([[x, y, z], [x, y, z + h]], '#9bb2bf', 1.5);
  line([[x + 7, y, z], [x + 7, y, z + h]], '#9bb2bf', 1.5);
  for (let i = 3; i < h; i += 7) line([[x, y, z + i], [x + 7, y, z + i]], '#9bb2bf', 1.1);
}

function tank(x, y, r, h) {
  box(x - r - 3, y - r - 3, 0, 2 * r + 6, 2 * r + 6, 4);
  cylinder(x, y, 4, r, h, [5, h - 6]);
  cylinder(x, y, h + 4, 4, 5);
}

function reactor() {
  const x = 119, y = 46;
  box(x - 23, y - 23, 0, 46, 46, 5);
  cylinder(x, y, 5, 20, 84, [7, 40, 77]);
  cylinder(x, y, 89, 5, 10);
  box(x - 6, y - 6, 99, 12, 12, 15);
  pipe([[x + 18, y, 44], [x + 30, y, 44], [x + 30, y + 21, 44]], 3.5);
  ladder(x - 4, y + 22, 6, 72);
}

function column() {
  const x = 209, y = 35;
  box(x - 18, y - 18, 0, 36, 36, 5);
  cylinder(x, y, 5, 14, 177, [7, 27, 49, 71, 93, 115, 137, 159, 171]);
  cylinder(x, y, 182, 4, 7);
  ladder(x - 5, y + 16, 6, 166);
  for (const z of [63, 122]) {
    line([[x - 20, y - 19, z], [x + 20, y - 19, z], [x + 20, y + 21, z], [x - 20, y + 21, z], [x - 20, y - 19, z]], '#8daab8', 1.7);
    line([[x - 20, y + 21, z], [x - 20, y + 21, z + 8], [x + 20, y + 21, z + 8], [x + 20, y + 21, z]], '#8daab8', 1.2);
  }
}

function rack() {
  for (const x of [145, 220, 295, 370, 426]) {
    line([[x, 102, 0], [x, 102, 29], [x, 124, 29], [x, 124, 0]], '#91aab8', 2.2);
    line([[x, 102, 12], [x, 124, 12]], '#647f90', 1.5);
  }
  for (const y of [105, 113, 121]) pipe([[142, y, 32], [427, y, 32]], 3.5);
}

box(0, 0, -10, 470, 180, 10);
for (let x = 20; x < 470; x += 20) line([[x, 0, .1], [x, 180, .1]], '#718b9b', .6, 'opacity=".28"');
for (let y = 20; y < 180; y += 20) line([[0, y, .1], [470, y, .1]], '#718b9b', .6, 'opacity=".28"');

// Interconnecting pipes are placed behind the equipment.
pipe([[45, 35, 52], [45, 35, 76], [119, 35, 76], [119, 46, 76]], 4);
pipe([[119, 46, 58], [154, 46, 58], [154, 35, 58], [209, 35, 58]], 4);
pipe([[209, 35, 150], [246, 35, 150], [246, 35, 85], [304, 35, 85], [304, 40, 70]], 4);
pipe([[304, 40, 48], [360, 40, 48], [360, 42, 48], [397, 42, 48]], 4);

const equipment = [
  [80, () => tank(45, 35, 24, 42)],
  [165, reactor],
  [230, () => tank(65, 137, 23, 34)],
  [244, column],
  [330, rack],
  [344, () => tank(304, 40, 25, 62)],
  [439, () => tank(397, 42, 27, 48)],
  [465, () => tank(333, 132, 20, 27)]
];
for (const [, draw] of equipment.sort((a, b) => a[0] - b[0])) draw();

const svg = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="70 0 660 450">',
  '<defs>',
  '<linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#45596a"/><stop offset=".35" stop-color="#71899a"/><stop offset=".72" stop-color="#536b7d"/><stop offset="1" stop-color="#394b5a"/></linearGradient>',
  '<pattern id="iso-grid" width="40" height="23.094" patternUnits="userSpaceOnUse"><path d="M0 0L40 23.094M40 0L0 23.094" fill="none" stroke="#88c0d0" stroke-opacity=".09" stroke-width=".8"/></pattern>',
  '</defs>',
  '<rect x="70" width="660" height="450" fill="#303946"/>',
  '<rect x="70" width="660" height="450" fill="url(#iso-grid)"/>',
  '<g stroke-linejoin="round" stroke-linecap="round">',
  ...art,
  '</g></svg>'
].join('\n');

const directory = new URL('../public/illustrations/', import.meta.url);
await mkdir(directory, { recursive: true });
await writeFile(new URL('chemical-plant.svg', directory), svg, 'utf8');
