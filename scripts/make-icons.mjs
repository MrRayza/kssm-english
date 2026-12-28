// Dependency-free PNG icon generator for Android PWA / Capacitor.
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function png(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0;
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

const NAVY = [15, 36, 64];
const RED = [200, 16, 46];
const GOLD = [242, 183, 5];
const WHITE = [255, 255, 255];

function render(size, { transparent = false, safeZone = false } = {}) {
  const buf = Buffer.alloc(size * size * 4);
  const set = (x, y, [r, g, b, a = 255]) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const i = (y * size + x) * 4;
    if (!transparent && a === 255) { buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = 255; return; }
    if (transparent) {
      if (a === 255) { buf[i] = r; buf[i + 1] = g; buf[i + 2] = b; buf[i + 3] = 255; }
      else {
        const blend = (c, bg) => Math.round(c * (a / 255) + bg * (1 - a / 255));
        buf[i] = blend(r, buf[i]); buf[i + 1] = blend(g, buf[i + 1]); buf[i + 2] = blend(b, buf[i + 2]);
        buf[i + 3] = Math.min(255, buf[i + 3] + a);
      }
    } else {
      const blend = (c, bg) => Math.round(c * (a / 255) + bg * (1 - a / 255));
      buf[i] = blend(r, buf[i]); buf[i + 1] = blend(g, buf[i + 1]); buf[i + 2] = blend(b, buf[i + 2]);
    }
  };
  const rect = (x0, y0, w, h, color) => {
    for (let y = Math.round(y0); y < Math.round(y0 + h); y++) {
      for (let x = Math.round(x0); x < Math.round(x0 + w); x++) set(x, y, color);
    }
  };

  if (!transparent) {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) set(x, y, y >= size * 0.75 ? RED : NAVY);
  }

  // White "E" and gold check badge — scaled into the adaptive-icon safe zone when needed.
  const ex = size * (safeZone ? 0.27 : 0.19);
  const ey = size * (safeZone ? 0.34 : 0.24);
  const ew = size * (safeZone ? 0.24 : 0.30);
  const eh = size * (safeZone ? 0.28 : 0.40);
  const t = Math.max(3, Math.round(size * (safeZone ? 0.042 : 0.055)));
  rect(ex, ey, t, eh, WHITE);
  rect(ex, ey, ew, t, WHITE);
  rect(ex, ey + (eh - t) / 2, ew * 0.82, t, WHITE);
  rect(ex, ey + eh - t, ew, t, WHITE);

  const cx = size * (safeZone ? 0.68 : 0.76);
  const cy = size * (safeZone ? 0.48 : 0.34);
  const r = size * (safeZone ? 0.105 : 0.135);
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) {
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
      if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) set(x, y, GOLD);
    }
  }
  const stroke = Math.max(3, size * (safeZone ? 0.026 : 0.032));
  const seg = (x1, y1, x2, y2) => {
    const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1) * 2);
    for (let i = 0; i <= steps; i++) {
      const px = x1 + ((x2 - x1) * i) / steps;
      const py = y1 + ((y2 - y1) * i) / steps;
      for (let dy = -stroke / 2; dy <= stroke / 2; dy += 0.5) {
        for (let dx = -stroke / 2; dx <= stroke / 2; dx += 0.5) {
          set(Math.round(px + dx), Math.round(py + dy), NAVY);
        }
      }
    }
  };
  seg(cx - r * 0.45, cy, cx - r * 0.08, cy + r * 0.36);
  seg(cx - r * 0.08, cy + r * 0.36, cx + r * 0.5, cy - r * 0.36);

  return png(size, size, buf);
}

for (const size of [192, 512]) {
  writeFileSync(`public/icon-${size}.png`, render(size));
  console.log(`wrote public/icon-${size}.png`);
}

// Android legacy launcher icons + adaptive foreground icons
const densities = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
for (const [dpi, scale] of Object.entries(densities)) {
  const dir = `android/app/src/main/res/mipmap-${dpi}`;
  const legacy = render(Math.round(48 * scale));
  writeFileSync(`${dir}/ic_launcher.png`, legacy);
  writeFileSync(`${dir}/ic_launcher_round.png`, legacy);
  writeFileSync(`${dir}/ic_launcher_foreground.png`, render(Math.round(108 * scale), { transparent: true, safeZone: true }));
  console.log(`wrote ${dir} icons`);
}
