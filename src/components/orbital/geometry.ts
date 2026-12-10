export type Vec3 = [number, number, number];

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

export function buildStars(count: number, seed = 20260908): Float32Array {
  const random = seeded(seed);
  const data = new Float32Array(count * 5);
  for (let i = 0; i < count; i++) {
    const z = random() * 2 - 1;
    const phi = random() * Math.PI * 2;
    const ring = Math.sqrt(1 - z * z);
    const distance = 40 + random() * 60;
    const brightness = random();
    data.set(
      [
        ring * Math.cos(phi) * distance,
        z * distance,
        ring * Math.sin(phi) * distance,
        1 + 0.75 * brightness ** 3,
        0.06 + 0.44 * brightness ** 4,
      ],
      i * 5,
    );
  }
  return data;
}

function pushPolyline(out: number[], points: Vec3[]) {
  for (let i = 1; i < points.length; i++) {
    out.push(...points[i - 1], ...points[i]);
  }
}

export function buildGraticule(): Float32Array {
  const out: number[] = [];
  for (let lon = -180; lon < 180; lon += 20) {
    const points: Vec3[] = [];
    for (let lat = -80; lat <= 80; lat += 4) points.push(lonLatToVec(lon, lat));
    pushPolyline(out, points);
  }
  for (let lat = -60; lat <= 60; lat += 20) {
    const points: Vec3[] = [];
    for (let lon = -180; lon <= 180; lon += 4)
      points.push(lonLatToVec(lon, lat));
    pushPolyline(out, points);
  }
  return new Float32Array(out);
}

export function buildSphere(rings = 24, segments = 48): Float32Array {
  const vertex = (r: number, s: number) =>
    lonLatToVec((s / segments) * 360 - 180, 90 - (r / rings) * 180);
  const out: number[] = [];
  for (let r = 0; r < rings; r++) {
    for (let s = 0; s < segments; s++) {
      const a = vertex(r, s);
      const b = vertex(r + 1, s);
      const c = vertex(r + 1, s + 1);
      const d = vertex(r, s + 1);
      out.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
  }
  return new Float32Array(out);
}

export function decodeCoastline(buffer: ArrayBuffer): Float32Array {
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

  const out: number[] = [];
  const lineCount = varint();
  for (let line = 0; line < lineCount; line++) {
    const pointCount = varint();
    const points: Vec3[] = [];
    let x = 0;
    let y = 0;
    for (let i = 0; i < pointCount; i++) {
      x += signed();
      y += signed();
      points.push(lonLatToVec(x / 20, y / 20));
    }
    pushPolyline(out, points);
  }
  return new Float32Array(out);
}

export function buildLimb(steps = 256): Float32Array {
  const out = new Float32Array((steps + 1) * 4);
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    out.set([t, -1, t, 1], i * 4);
  }
  return out;
}
