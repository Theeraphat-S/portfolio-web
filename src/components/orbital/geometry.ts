import type { Vec3 } from "./journey";

export function lonLatToVec(lonDeg: number, latDeg: number): Vec3 {
  const lon = (lonDeg * Math.PI) / 180;
  const lat = (latDeg * Math.PI) / 180;
  return [
    Math.cos(lat) * Math.sin(lon),
    Math.sin(lat),
    Math.cos(lat) * Math.cos(lon),
  ];
}

function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 256² noise; the second channel is the first shifted by (37, 17), the next slice in depth. */
export function buildNoise(seed = 11): Uint8Array {
  const random = seeded(seed);
  const base = Uint8Array.from({ length: 65536 }, () => random() * 256);
  const out = new Uint8Array(65536 * 2);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const i = y * 256 + x;
      out[i * 2] = base[i];
      out[i * 2 + 1] = base[((y + 17) & 255) * 256 + ((x + 37) & 255)];
    }
  }
  return out;
}

const MILKY_WAY_SHARE = 0.55;

/** x, y (0–1), depth, size in px, opacity. Over half gather along a diagonal band: the Milky Way. */
export function buildStars(count: number, seed = 20260908): Float32Array {
  const random = seeded(seed);
  const data = new Float32Array(count * 5);
  for (let i = 0; i < count; i++) {
    const x = random();
    let y = random();
    const brightness = random();
    const inBand = random() < MILKY_WAY_SHARE;
    if (inBand) {
      const spread = (random() + random() + random() - 1.5) * 0.3;
      y = (((0.95 - x * 0.7 + spread) % 1) + 1) % 1;
    }
    data.set(
      [
        x,
        y,
        0.3 + 0.7 * random(),
        (inBand ? 0.9 : 1.1) + 1.5 * brightness ** 8,
        0.12 + 0.75 * brightness ** 5,
      ],
      i * 5,
    );
  }
  return data;
}

type LonLat = [lon: number, lat: number];

function decodeCoastline(buffer: ArrayBuffer): LonLat[][] {
  const bytes = new Uint8Array(buffer);
  let offset = 0;
  const varint = () => {
    let value = 0;
    let shift = 0;
    let byte: number;
    do {
      byte = bytes[offset++];
      value |= (byte & 0x7f) << shift;
      shift += 7;
    } while (byte & 0x80);
    return value >>> 0;
  };
  const signed = () => {
    const n = varint();
    return (n >>> 1) ^ -(n & 1);
  };
  return Array.from({ length: varint() }, () => {
    let x = 0;
    let y = 0;
    return Array.from({ length: varint() }, (): LonLat => {
      x += signed();
      y += signed();
      return [x / 20, y / 20];
    });
  });
}

const same = (a: LonLat, b: LonLat) => a[0] === b[0] && a[1] === b[1];

/** The file splits the big continents into several open lines; join them end to end. */
function joinLines(lines: LonLat[][]): LonLat[][] {
  const pending = [...lines];
  const rings: LonLat[][] = [];
  while (pending.length > 0) {
    let ring = pending.pop()!;
    for (const flip of [false, true]) {
      if (flip) ring = [...ring].reverse();
      while (!same(ring[0], ring[ring.length - 1])) {
        const end = ring[ring.length - 1];
        const next = pending.findIndex(
          (line) => same(line[0], end) || same(line[line.length - 1], end),
        );
        if (next < 0) break;
        const [line] = pending.splice(next, 1);
        ring = ring.concat(same(line[0], end) ? line : [...line].reverse());
      }
    }
    rings.push(ring);
  }
  return rings;
}

/** Paints the coastline file as a white-on-black land mask, longitude across and latitude down. */
export function paintLandMask(buffer: ArrayBuffer): HTMLCanvasElement | null {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  for (const ring of joinLines(decodeCoastline(buffer))) {
    const first = ring[0];
    const last = ring[ring.length - 1];
    // Antarctica runs edge to edge, so it closes around the pole.
    if (Math.abs(first[0] - last[0]) === 360) {
      ring.push([last[0], -90], [first[0], -90]);
    }
    ring.forEach(([lon, lat], i) => {
      const x = ((lon + 180) / 360) * canvas.width;
      const y = ((90 - lat) / 180) * canvas.height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
  }
  ctx.fillStyle = "#fff";
  ctx.fill("evenodd");
  return canvas;
}

/** Strip of (turn 0–1, side) pairs; half a turn is `steps / 2` segments. */
export function buildRibbon(steps: number): Float32Array {
  const out = new Float32Array((steps + 1) * 4);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    out.set([t, -1, t, 1], i * 4);
  }
  return out;
}
