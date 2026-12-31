export type Vec3 = [number, number, number];

export const BODIES = [
  "sun",
  "mercury",
  "venus",
  "earth",
  "mars",
  "jupiter",
  "saturn",
  "uranus",
  "neptune",
] as const;
export type BodyName = (typeof BODIES)[number];

export interface Body {
  name: BodyName;
  x: number;
  y: number;
  r: number;
  alpha: number;
  spin: number;
  pitch: number;
  roll: number;
  light: Vec3;
}

export interface Orbit {
  radius: number;
  phase: number;
}

export interface System {
  x: number;
  y: number;
  alpha: number;
  flat: number;
  roll: number;
  fade: [axis: 0 | 1, from: number, to: number];
  orbits: Orbit[];
}

export interface Scene {
  system: System | null;
  back: Body[];
  sun: Body | null;
  front: Body[];
}

const DEG = Math.PI / 180;

const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const PLANETS: {
  name: BodyName;
  orbit: number;
  r: number;
  phase: number;
  speed: number;
}[] = [
  { name: "mercury", orbit: 0.18, r: 0.007, phase: 325, speed: 2.4 },
  { name: "venus", orbit: 0.25, r: 0.012, phase: 205, speed: 1.8 },
  { name: "earth", orbit: 0.33, r: 0.014, phase: 295, speed: 1.4 },
  { name: "mars", orbit: 0.41, r: 0.01, phase: 25, speed: 1.15 },
  { name: "jupiter", orbit: 0.54, r: 0.038, phase: 238, speed: 0.7 },
  { name: "saturn", orbit: 0.69, r: 0.027, phase: 318, speed: 0.55 },
  { name: "uranus", orbit: 0.82, r: 0.017, phase: 110, speed: 0.4 },
  { name: "neptune", orbit: 0.95, r: 0.019, phase: 256, speed: 0.3 },
];

const POSE: Record<BodyName, [pitch: number, roll: number]> = {
  sun: [0, 0],
  mercury: [0, 0],
  venus: [0, 0],
  earth: [12, -8],
  mars: [14, -25],
  jupiter: [6, -12],
  saturn: [17, -20],
  uranus: [8, 82],
  neptune: [10, -24],
};

type Key = [p: number, x: number, y: number, r: number, alpha: number];

interface Track {
  name: BodyName;
  light: Vec3;
  spin: [at: number, perChapter: number];
  wide: Key[];
  narrow: Key[];
}

const NEPTUNE_ARRIVES = 1.2;

/** Radians a second for a planet of speed 1: Mercury circles in about a minute, Neptune in nine. */
const ORBIT_RATE = 0.04;
/** Degrees a second a chapter planet turns. Earth holds still so the Chiang Mai pin stays in view. */
const SPIN_RATE = 2;
/** Page column, its padding and the Hero copy beside the phones. */
const COLUMN = 1152;
const PADDING = 32;
const SUMMARY_RIGHT = PADDING + 576;
const HEADLINE_TOP = 204;

const TRACKS: Track[] = [
  {
    name: "neptune",
    light: [0.85, 0.42, 0.14],
    spin: [40, 40],
    wide: [
      [NEPTUNE_ARRIVES, 0.95, 0.5, 0.34, 1],
      [2, 0.97, -0.5, 0.34, 1],
    ],
    narrow: [
      [NEPTUNE_ARRIVES, 1, 0.2, 0.36, 0.75],
      [2, 1, -0.3, 0.36, 0.6],
    ],
  },
  {
    name: "saturn",
    light: [0.55, 0.4, 0.62],
    spin: [0, 60],
    wide: [
      [1.85, 0.89, 0.66, 0.19, 0],
      [2, 0.89, 0.54, 0.19, 1],
      [2.09, 0.89, 0.24, 0.18, 1],
      [2.2, 0.96, 0.2, 0.1, 0.55],
      [2.85, 0.96, 0.14, 0.1, 0.55],
      [2.98, 0.96, -0.4, 0.1, 0.55],
    ],
    narrow: [
      [1.9, 0.82, 0.56, 0.19, 0],
      [2, 0.82, 0.44, 0.19, 0.9],
      [2.05, 0.84, 0.12, 0.18, 0.6],
      [2.12, 0.88, -0.3, 0.18, 0],
    ],
  },
  {
    name: "jupiter",
    light: [0.6, 0.35, 0.6],
    spin: [30, 70],
    wide: [
      [2.9, 0.93, 1.5, 0.33, 1],
      [3.05, 0.93, 0.78, 0.33, 1],
      [3.45, 0.95, 0.34, 0.33, 1],
      [4, 0.97, -0.5, 0.33, 1],
    ],
    narrow: [
      [2.97, 1, 0.8, 0.36, 0],
      [3, 1, 0.5, 0.36, 0.8],
      [3.05, 1, 0.42, 0.36, 0.8],
      [3.3, 1, 0.02, 0.36, 0.5],
      [3.6, 1, -0.4, 0.36, 0],
    ],
  },
  {
    name: "mars",
    light: [0.6, 0.4, 0.5],
    spin: [0, 80],
    wide: [
      [3.8, 0.9, 1.3, 0.2, 1],
      [4.05, 0.9, 0.66, 0.2, 1],
      [4.25, 0.92, 0.3, 0.19, 1],
      [4.6, 0.96, -0.3, 0.17, 1],
    ],
    narrow: [
      [3.95, 0.92, 0.61, 0.24, 0],
      [4.03, 0.92, 0.42, 0.24, 0.85],
      [4.15, 0.94, 0, 0.24, 0.5],
      [4.3, 0.94, -0.3, 0.24, 0],
    ],
  },
  {
    name: "earth",
    light: [0.46, 0.42, 0.78],
    spin: [-138, -8],
    wide: [
      [4.75, 0.69, 1.6, 0.54, 1],
      [5, 0.69, 0.98, 0.54, 1],
      [5.5, 0.69, 0.55, 0.54, 1],
      [6, 0.69, 0.12, 0.54, 1],
    ],
    narrow: [
      [4.93, 0.95, 0.75, 0.5, 0],
      [5.05, 0.95, 0.42, 0.5, 0.8],
      [5.5, 1, 0.1, 0.5, 0.45],
      [6, 1, -0.05, 0.5, 0.35],
    ],
  },
];

const RESTS = [0, 1.3, 2.3, 3.3, 4.2, 5.7];

export const restAt = (position: number): number =>
  RESTS[Math.min(Math.max(Math.floor(position), 0), RESTS.length - 1)];

function sample(keys: Key[], p: number): Key | null {
  const last = keys.length - 1;
  if (p < keys[0][0] || (p > keys[last][0] && keys[last][0] < 6)) return null;
  let i = 0;
  while (i < last - 1 && p > keys[i + 1][0]) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const t = clamp01((p - a[0]) / (b[0] - a[0]));
  return a.map((value, k) => mix(value, b[k], t)) as Key;
}

export interface JourneyInput {
  position: number;
  width: number;
  height: number;
  /** Pixels scrolled: the system rides with the Hero so its planets never slide under the copy. */
  scrolled: number;
  wide: boolean;
  fadeIn: number;
  swing: number;
  /** Seconds of idle motion so far; 0 is the composed still. */
  time?: number;
}

export function sceneAt(input: JourneyInput): Scene {
  const { position, width, height, scrolled, wide, fadeIn, swing } = input;
  const time = input.time ?? 0;
  const p = Math.min(Math.max(position, 0), 6);
  const unit = wide ? height : Math.min(width, 560);
  const scene: Scene = { system: null, back: [], sun: null, front: [] };

  const zoom = smooth(clamp01((p - 0.3) / (NEPTUNE_ARRIVES - 0.3)));
  if (zoom < 1) {
    // The Hero copy is laid out in pixels, so the system around it is too.
    const phone = width < 640;
    const reach = wide ? Math.min(900, width * 0.64) : width * 0.98;
    const flat = wide ? 0.36 : 0.42;
    const roll = (wide ? 14 : 24) * DEG;
    const home = wide
      ? // Half behind the phones, so they pass in front of the Sun.
        [
          (width + Math.min(width, COLUMN)) / 2 - PADDING + 24,
          height <= 800 ? 250 : 300,
        ]
      : phone
        ? [width * 1.03, 222]
        : [width * 0.86, 225];
    const place = (orbit: number, phase: number): [number, number] => {
      const x = Math.cos(phase) * orbit * reach;
      const y = Math.sin(phase) * orbit * reach * flat;
      return [
        x * Math.cos(roll) - y * Math.sin(roll),
        x * Math.sin(roll) + y * Math.cos(roll),
      ];
    };
    const phaseOf = (planet: (typeof PLANETS)[number]) =>
      planet.phase * DEG +
      planet.speed * (p * 0.9 - swing * 1.6 + time * ORBIT_RATE);
    const copyRight = wide
      ? Math.max(0, (width - COLUMN) / 2) + SUMMARY_RIGHT
      : Math.min(width * 0.8, 560);
    /** 1 clear of the Hero copy, 0 behind it (a phone keeps a faint trace). */
    const clearOf = (px: number, py: number, r: number) => {
      const beside = (px - r - copyRight) / 60;
      const above = (HEADLINE_TOP - scrolled - py - r) / 40;
      return mix(wide ? 0 : 0.35, 1, smooth(clamp01(Math.max(beside, above))));
    };

    const neptune = PLANETS[PLANETS.length - 1];
    const offset = place(neptune.orbit, phaseOf(neptune));
    const target = (wide ? TRACKS[0].wide : TRACKS[0].narrow)[0];
    const scale = Math.exp(
      zoom * Math.log((target[3] * unit) / (neptune.r * reach)),
    );
    const nx = mix(home[0] + offset[0], target[1] * width, zoom);
    const ny = mix(home[1] - scrolled - offset[1], target[2] * height, zoom);
    const x = nx - offset[0] * scale;
    const y = ny + offset[1] * scale;
    const others = fadeIn * clamp01(1 - zoom * 4);

    scene.system = {
      x,
      y,
      alpha: others,
      flat,
      roll,
      fade: wide
        ? [0, width * 0.4, width * 0.6]
        : [1, 500 - scrolled, 340 - scrolled],
      orbits: PLANETS.map((planet) => ({
        radius: planet.orbit * reach * scale,
        phase: phaseOf(planet),
      })),
    };
    scene.sun = {
      name: "sun",
      x,
      y,
      r: (wide ? 0.105 : phone ? 0.15 : 0.12) * reach * scale,
      alpha: others,
      spin: p * 20 + time * SPIN_RATE,
      pitch: 0,
      roll: 0,
      light: [0, 0, 1],
    };
    for (const planet of PLANETS) {
      const phase = phaseOf(planet);
      const [ox, oy] = place(planet.orbit, phase);
      const isNeptune = planet === neptune;
      const [pitch, bodyRoll] = POSE[planet.name];
      const distance = Math.hypot(ox, oy) || 1;
      const far = Math.sin(phase);
      const lit: Vec3 = [
        (-ox / distance) * 0.8,
        (-oy / distance) * 0.8,
        0.45 + far * 0.35,
      ];
      const arrive = isNeptune ? zoom : 0;
      const light = lit.map((v, i) =>
        mix(v, TRACKS[0].light[i], arrive),
      ) as Vec3;
      const [fadeAxis, fadeFrom, fadeTo] = scene.system.fade;
      const px = x + ox * scale;
      const py = y - oy * scale;
      const r = planet.r * reach * scale;
      const shown =
        smooth(
          clamp01(((fadeAxis ? py : px) - fadeFrom) / (fadeTo - fadeFrom)),
        ) * clearOf(px, py, r);
      (far > 0 ? scene.back : scene.front).push({
        name: planet.name,
        x: px,
        y: py,
        r,
        alpha: isNeptune
          ? fadeIn * mix(shown, target[4], zoom) * (1 - 2.4 * zoom * (1 - zoom))
          : others * shown,
        spin: isNeptune
          ? TRACKS[0].spin[0] + (p - 1) * TRACKS[0].spin[1] + time * SPIN_RATE
          : p * 90 + time * SPIN_RATE * 5,
        pitch,
        roll: bodyRoll,
        light,
      });
    }
    scene.back.reverse();
  }

  TRACKS.forEach((track, index) => {
    if (index === 0 && zoom < 1) return;
    const key = sample(wide ? track.wide : track.narrow, p);
    if (!key || key[4] <= 0) return;
    const [pitch, roll] = POSE[track.name];
    const chapter = index + 1;
    // Between 1024 and 1280 the copy reaches the edge, so planets stand further out.
    const outward =
      wide && track.name !== "earth" ? Math.max(0, 1280 - width) * 0.35 : 0;
    scene.front.push({
      name: track.name,
      x: key[1] * width + outward,
      y: key[2] * height,
      r: key[3] * unit,
      alpha: key[4] * fadeIn,
      spin:
        track.spin[0] +
        (p - chapter - 0.7) * track.spin[1] +
        (track.name === "earth" ? 0 : time * SPIN_RATE),
      pitch,
      roll,
      light: track.light,
    });
  });

  return scene;
}

/** Row-major body → view rotation: spin about the axis, pitch the pole to the reader, then roll. */
export function rotationOf(body: Body): number[] {
  const [a, b, c] = [body.spin * DEG, body.pitch * DEG, body.roll * DEG];
  const [ca, sa, cb, sb, cc, sc] = [
    Math.cos(a),
    Math.sin(a),
    Math.cos(b),
    Math.sin(b),
    Math.cos(c),
    Math.sin(c),
  ];
  return [
    cc * ca - sc * sb * sa,
    -sc * cb,
    cc * sa + sc * sb * ca,
    sc * ca + cc * sb * sa,
    cc * cb,
    sc * sa - cc * sb * ca,
    -cb * sa,
    sb,
    cb * ca,
  ];
}

export function project(body: Body, [x, y, z]: Vec3): Vec3 {
  const m = rotationOf(body);
  return [
    body.x + (m[0] * x + m[1] * y + m[2] * z) * body.r,
    body.y - (m[3] * x + m[4] * y + m[5] * z) * body.r,
    m[6] * x + m[7] * y + m[8] * z,
  ];
}
