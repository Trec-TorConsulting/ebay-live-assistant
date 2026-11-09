// Generates PNG icons for eBay Live Assistant with zero dependencies.
import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
};

const png = (size, pixel) => {
  const rows = [];
  for (let y = 0; y < size; y++) {
    const row = Buffer.alloc(1 + size * 4);
    for (let x = 0; x < size; x++) row.set(pixel(x + 0.5, y + 0.5, size), 1 + x * 4);
    rows.push(row);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(Buffer.concat(rows))),
    chunk('IEND', Buffer.alloc(0)),
  ]);
};

// eBay Live colors: vibrant blue background, white badge with live broadcast dot (red)
const BLUE = [0, 100, 210, 255];
const WHITE = [255, 255, 255, 255];
const RED = [229, 50, 56, 255];
const CLEAR = [0, 0, 0, 0];

const insideRounded = (x, y, s, r) => {
  const cx = Math.min(Math.max(x, r), s - r);
  const cy = Math.min(Math.max(y, r), s - r);
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
};

const pixel = (x, y, s) => {
  if (!insideRounded(x, y, s, s * 0.22)) return CLEAR;
  // Live broadcast red dot in top-right quadrant
  const dotX = s * 0.72;
  const dotY = s * 0.28;
  const dotR = s * 0.12;
  const ddx = x - dotX;
  const ddy = y - dotY;
  if (ddx * ddx + ddy * ddy <= dotR * dotR) return RED;

  // Central "E" / play marker shape in white
  const playLeft = s * 0.30;
  const playRight = s * 0.65;
  const playTop = s * 0.35;
  const playBottom = s * 0.75;
  if (x >= playLeft && x <= playRight && y >= playTop && y <= playBottom) {
    if (x >= playLeft + s * 0.12 && y >= playTop + s * 0.10 && y <= playBottom - s * 0.10) {
      return BLUE;
    }
    return WHITE;
  }

  return BLUE;
};

for (const dir of ['public/icons', 'dist/icons']) {
  mkdirSync(dir, { recursive: true });
  for (const size of [16, 48, 128]) {
    writeFileSync(`${dir}/icon-${size}.png`, png(size, pixel));
  }
}
console.log('Icons written.');
