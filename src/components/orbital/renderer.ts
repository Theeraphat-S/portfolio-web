/// <reference types="vite/client" />
import { buildNoise, buildRibbon, buildStars } from "./geometry";
import { BODIES, rotationOf } from "./journey";
import type { Body, BodyName, Scene } from "./journey";

export type Rgb = [number, number, number];
export type Palette = Record<BodyName | "ink" | "void", Rgb>;

export interface FrameInput {
  scene: Scene;
  starAlpha: number;
  starShare: number;
  drift: number;
  /** Left and right edge of the copy column (0–1); stars dim inside it. */
  copy: [left: number, right: number];
  /** Seconds of idle motion so far. */
  time: number;
}

const STAR_VS = `
attribute vec3 aStar;
attribute vec2 aLook;
uniform float uDrift;
uniform float uDpr;
uniform vec2 uCopy;
uniform float uTime;
varying float vAlpha;
void main() {
  float y = fract(aStar.y - uDrift * aStar.z);
  gl_Position = vec4(aStar.x * 2.0 - 1.0, 1.0 - y * 2.0, 0.0, 1.0);
  gl_PointSize = max(aLook.x * uDpr, 1.0);
  float inCopy = smoothstep(uCopy.x - 0.03, uCopy.x + 0.03, aStar.x)
    * (1.0 - smoothstep(uCopy.y - 0.03, uCopy.y + 0.03, aStar.x));
  float seed = fract(sin(dot(aStar.xy, vec2(12.9898, 78.233))) * 43758.5453);
  float twinkle = 1.0 + 0.55 * sin(uTime * (0.7 + 1.6 * seed) + seed * 6.2831853);
  vAlpha = min(aLook.y * twinkle, 1.0) * mix(1.0, 0.3, inCopy);
}`;

const STAR_FS = `
precision mediump float;
uniform vec3 uColor;
uniform float uAlpha;
varying float vAlpha;
void main() {
  float r = length(gl_PointCoord * 2.0 - 1.0);
  float a = (1.0 - smoothstep(0.6, 1.0, r)) * vAlpha * uAlpha;
  gl_FragColor = vec4(uColor * a, a);
}`;

const ORBIT_VS = `
attribute vec2 aRing;
uniform vec2 uViewport;
uniform vec2 uCenter;
uniform float uRadius;
uniform float uFlat;
uniform float uRoll;
uniform mediump float uHalfWidth;
varying float vTurn;
varying float vDist;
varying vec2 vPos;
void main() {
  float a = aRing.x * 6.2831853;
  vec2 p = vec2(cos(a), sin(a) * uFlat) * uRadius;
  vec2 n = normalize(vec2(cos(a) * uFlat, sin(a)));
  float extent = uHalfWidth + 1.0;
  p += n * aRing.y * extent;
  float c = cos(uRoll);
  float s = sin(uRoll);
  p = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  vPos = uCenter + vec2(p.x, -p.y);
  vTurn = aRing.x;
  vDist = aRing.y * extent;
  gl_Position = vec4(vPos.x / uViewport.x * 2.0 - 1.0, 1.0 - vPos.y / uViewport.y * 2.0, 0.0, 1.0);
}`;

const ORBIT_FS = `
precision highp float;
uniform vec3 uColor;
uniform float uAlpha;
uniform float uPhase;
uniform vec3 uFade;
uniform mediump float uHalfWidth;
varying float vTurn;
varying float vDist;
varying vec2 vPos;
void main() {
  // Brightest just behind the planet, like a long exposure.
  float trail = 1.0 - fract(uPhase - vTurn);
  float edge = clamp(uHalfWidth + 0.5 - abs(vDist), 0.0, 1.0);
  float along = uFade.x > 0.5 ? vPos.y : vPos.x;
  float t = clamp((along - uFade.y) / (uFade.z - uFade.y), 0.0, 1.0);
  float a = edge * uAlpha * t * (0.16 + 0.5 * trail * trail * trail);
  gl_FragColor = vec4(uColor * a, a);
}`;

const BODY_VS = `
attribute vec2 aCorner;
uniform vec2 uViewport;
uniform vec2 uCenter;
uniform highp float uRadius;
uniform float uExtent;
varying vec2 vP;
void main() {
  vP = aCorner * uExtent;
  vec2 p = uCenter + vec2(vP.x, -vP.y) * uRadius;
  gl_Position = vec4(p.x / uViewport.x * 2.0 - 1.0, 1.0 - p.y / uViewport.y * 2.0, 0.0, 1.0);
}`;

// One small program per body: a single shader for all of them takes seconds to compile on Direct3D.
const bodyShader = (name: BodyName) => `
${BODIES.map((body, i) => `#define ${body.toUpperCase()} ${i}`).join("\n")}
#define KIND ${name.toUpperCase()}
#define AIR ${name === "earth" ? "1.0" : name === "neptune" ? "0.7" : "0.0"}
precision highp float;
uniform float uRadius;
uniform float uExtent;
uniform float uAlpha;
uniform vec3 uBase;
uniform vec3 uNight;
uniform vec3 uLight;
uniform mat3 uToBody;
uniform sampler2D uNoise;
uniform sampler2D uLand;
uniform float uHasLand;
uniform float uTime;
varying vec2 vP;

// Two neighbouring slices sit in the two channels, so one fetch gives smooth 3D noise.
float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  vec2 uv = i.xy + vec2(37.0, 17.0) * i.z + f.xy;
  vec2 v = texture2D(uNoise, (uv + 0.5) / 256.0).ra;
  return mix(v.x, v.y, f.z);
}
float fbm(vec3 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += amp * noise(p);
    p = p * 2.03 + 11.7;
    amp *= 0.5;
  }
  return sum;
}

float ringDensity(float d) {
  if (d < 1.24 || d > 2.27) return 0.0;
  float grain = noise(vec3(d * 46.0, 1.0, 2.0)) * 0.35 + noise(vec3(d * 11.0, 5.0, 3.0)) * 0.3;
  float a = 0.42 + grain;
  a *= mix(0.18, 1.0, smoothstep(1.46, 1.56, d));
  a *= 1.0 - 0.93 * smoothstep(1.93, 1.95, d) * (1.0 - smoothstep(2.01, 2.03, d));
  a *= mix(1.0, 0.7, smoothstep(2.02, 2.04, d));
  return a * smoothstep(1.24, 1.27, d) * (1.0 - smoothstep(2.24, 2.27, d));
}

vec3 bands(vec3 q, float count, float warp) {
  float flow = fbm(vec3(q.x * 2.2, q.y * 7.0, q.z * 2.2));
  float lat = q.y + (flow - 0.5) * warp;
  float wide = noise(vec3(lat * count, 2.7, 0.3));
  float thin = noise(vec3(lat * count * 3.1, 8.1, 4.4));
  return vec3(wide * 0.7 + thin * 0.3, flow, lat);
}

vec3 surface(vec3 q, out float water) {
  water = 0.0;
#if KIND == SUN
  return uBase;
#endif
#if KIND == MERCURY
  return uBase * (0.55 + 0.7 * fbm(q * 5.0));
#endif
#if KIND == VENUS
  return uBase * (0.7 + 0.5 * fbm(q * vec3(2.0, 5.0, 2.0)));
#endif
#if KIND == EARTH
  vec2 uv = vec2(atan(q.x, q.z) / 6.2831853 + 0.5, 0.5 - asin(clamp(q.y, -1.0, 1.0)) / 3.1415927);
  float land = uHasLand > 0.5
    ? smoothstep(0.35, 0.65, texture2D(uLand, uv).r)
    : smoothstep(0.5, 0.56, fbm(q * 2.2));
  float relief = fbm(q * 9.0);
  float dry = smoothstep(0.35, 0.62, fbm(q * 2.6 + 4.0) + 0.16 - abs(abs(q.y) - 0.4));
  vec3 ground = mix(vec3(0.16, 0.27, 0.15), vec3(0.5, 0.42, 0.28), dry) * (0.6 + 0.8 * relief);
  vec3 sea = uBase * (0.42 + 0.22 * fbm(q * 3.0));
  vec3 color = mix(sea, ground, land);
  float ice = smoothstep(0.96, 1.0, abs(q.y) + relief * 0.06);
  color = mix(color, vec3(0.72, 0.79, 0.86), ice);
  float cloud = smoothstep(0.5, 0.78, fbm(q * vec3(3.2, 5.6, 3.2) + fbm(q * 4.0) * 1.3 + vec3(uTime * 0.03, 0.0, 0.0)));
  water = (1.0 - land) * (1.0 - cloud) * (1.0 - ice);
  return mix(color, vec3(0.93, 0.95, 0.98), cloud * 0.72);
#endif
#if KIND == MARS
  float dark = smoothstep(0.46, 0.64, fbm(q * 2.3 + 7.0));
  float dust = fbm(q * 8.0);
  vec3 color = uBase * (0.72 + 0.55 * dust);
  color = mix(color, uBase * vec3(0.42, 0.36, 0.38), dark * 0.75);
  float ice = smoothstep(0.985, 1.01, q.y + dust * 0.07);
  return mix(color, vec3(0.86, 0.82, 0.8), ice);
#endif
#if KIND == JUPITER
  vec3 b = bands(q, 7.0, 0.09);
  vec3 cream = mix(uBase, vec3(1.0, 0.95, 0.87), 0.62);
  vec3 rust = uBase * vec3(0.72, 0.5, 0.38);
  vec3 color = mix(rust, cream, smoothstep(0.28, 0.66, b.x));
  color *= 0.82 + 0.36 * b.y;
  vec2 spot = vec2(atan(q.x, q.z) - 0.35, (q.y + 0.36) * 1.9);
  float d = length(spot * vec2(1.0, 1.15));
  color = mix(color, cream * 0.95, smoothstep(0.42, 0.3, d) * 0.6);
  color = mix(color, uBase * vec3(0.86, 0.42, 0.28) * (0.85 + 0.4 * b.y), smoothstep(0.27, 0.2, d));
  return mix(color, uBase * 0.55, smoothstep(0.72, 0.98, abs(q.y)) * 0.6);
#endif
#if KIND == SATURN
  vec3 b = bands(q, 6.0, 0.02);
  vec3 color = mix(uBase * 0.78, mix(uBase, vec3(1.0, 0.96, 0.86), 0.45), b.x);
  return mix(color, uBase * 0.6, smoothstep(0.7, 0.98, abs(q.y)) * 0.5);
#endif
#if KIND == URANUS
  return mix(uBase, vec3(0.9, 1.0, 1.0), 0.18 + 0.12 * q.y);
#endif
#if KIND == NEPTUNE
  vec3 b = bands(q, 5.0, 0.12);
  float wisp = smoothstep(0.58, 0.8, fbm(vec3(q.x * 2.5, q.y * 16.0, q.z * 2.5)));
  vec3 color = uBase * (0.62 + 0.55 * b.x);
  vec2 spot = vec2(atan(q.x, q.z) - 0.5, (q.y + 0.3) * 2.2);
  color *= 1.0 - 0.4 * smoothstep(0.34, 0.2, length(spot));
  return mix(color, vec3(0.85, 0.93, 1.0), wisp * 0.4);
#endif
}

void main() {
  float r = length(vP);
  float dither = (texture2D(uNoise, gl_FragCoord.xy / 256.0).r - 0.5) / 255.0;
  float disc = clamp((1.0 - r) * uRadius + 0.5, 0.0, 1.0);
  vec2 on = vP * min(1.0, 0.9999 / max(r, 0.0001));
  vec3 n = vec3(on, sqrt(max(0.0, 1.0 - dot(on, on))));

#if KIND == SUN
  vec3 q0 = uToBody * n;
  float grain = fbm(q0 * 5.0 + 1.6 * fbm(q0 * 14.0));
  vec3 hot = mix(uBase, vec3(1.0, 0.94, 0.8), 0.25 + 0.6 * pow(n.z, 0.7));
  vec3 body = hot * (0.86 + 0.28 * grain);
  float rays = 0.82 + 0.36 * noise(vec3(normalize(vP + 0.0001) * 3.0, 1.0) + vec3(0.0, 0.0, uTime * 0.25));
  float reach = clamp((r - 1.0) / (uExtent - 1.0), 0.0, 1.0);
  float corona = exp(-(max(r, 1.0) - 1.0) * 2.6) * pow(1.0 - reach, 2.0) * 0.5 * rays;
  vec4 color = mix(vec4(uBase * corona + dither, corona * 0.6), vec4(body, 1.0), disc);
  gl_FragColor = max(color, 0.0) * uAlpha;
#else
  float water;
  vec3 q = uToBody * n;
  vec3 color = surface(q, water);
  float facing = dot(n, uLight);
  float day = smoothstep(-0.06, 0.9, facing);

#if KIND == SATURN
  vec3 sunward = uToBody * uLight;
  float s = -q.y / sunward.y;
  if (s > 0.0) day *= 1.0 - 0.75 * ringDensity(length(q + s * sunward));
#endif

  color *= day;
  if (water > 0.0) {
    vec3 h = normalize(uLight + vec3(0.0, 0.0, 1.0));
    color += vec3(0.9, 0.95, 1.0) * pow(max(dot(n, h), 0.0), 60.0) * 0.32 * water;
  }
  // A thin lit edge of air on the worlds that have one.
  float air = AIR * pow(1.0 - n.z, 3.0) * smoothstep(-0.15, 0.6, facing);
  color += mix(uBase, vec3(0.75, 0.88, 1.0), 0.45) * air * 0.75;
  color += uNight + uBase * 0.012;

  vec4 result = vec4(color + dither, 1.0) * disc;

  if (AIR > 0.0) {
    float rim = exp(-max(r - 1.0, 0.0) * 42.0) * smoothstep(-0.1, 0.8, dot(normalize(vP + 0.0001), uLight.xy));
    float a = rim * 0.38 * (1.0 - disc);
    result += vec4(mix(uBase, vec3(0.75, 0.88, 1.0), 0.4) * a, a * 0.5);
  }

#if KIND == SATURN
  vec3 o = uToBody * vec3(vP, 0.0);
  vec3 dir = uToBody * vec3(0.0, 0.0, -1.0);
  float t = -o.y / dir.y;
  vec3 hit = o + t * dir;
  float density = ringDensity(length(hit));
  if (density > 0.0) {
    float behind = r < 1.0 && -t < n.z ? 1.0 : 0.0;
    float along = dot(hit, sunward);
    float miss = dot(hit, hit) - along * along;
    float shade = along < 0.0 ? smoothstep(0.94, 1.02, miss) : 1.0;
    vec3 ice = mix(uBase, vec3(1.0, 0.97, 0.9), 0.35) * (0.55 + 0.5 * density) * mix(0.06, 0.95, shade);
    vec4 ring = vec4(ice + dither, 1.0) * density;
    result = behind > 0.5 ? result + ring * (1.0 - result.a) : ring + result * (1.0 - ring.a);
  }
#endif
  gl_FragColor = max(result, 0.0) * uAlpha;
#endif
}`;

const PENDING_MS = 30;

/** Starts a compile; `finish` reads the result, which blocks unless `done` says it is ready. */
function compile(gl: WebGLRenderingContext, vs: string, fs: string) {
  const program = gl.createProgram();
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ] as const) {
    const shader = gl.createShader(type);
    if (!program || !shader) continue;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  if (program) gl.linkProgram(program);
  return {
    done: () =>
      !program ||
      !parallel ||
      gl.isContextLost() ||
      gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR) === true,
    finish: () => {
      if (!program || !gl.getProgramParameter(program, gl.LINK_STATUS)) {
        if (import.meta.env.DEV && program) {
          console.warn("[orbital]", gl.getProgramInfoLog(program));
          for (const shader of gl.getAttachedShaders(program) ?? []) {
            console.warn("[orbital]", gl.getShaderInfoLog(shader));
          }
        }
        return null;
      }
      const uniforms = new Map<string, WebGLUniformLocation | null>();
      return {
        program,
        u: (name: string) => {
          if (!uniforms.has(name)) {
            uniforms.set(name, gl.getUniformLocation(program, name));
          }
          return uniforms.get(name) ?? null;
        },
        a: (name: string) => gl.getAttribLocation(program, name),
      };
    },
  };
}
type Program = NonNullable<ReturnType<ReturnType<typeof compile>["finish"]>>;

function buffer(gl: WebGLRenderingContext, data: Float32Array) {
  const b = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  return b;
}

export interface Renderer {
  resize: (width: number, height: number, dpr: number) => void;
  setLand: (mask: HTMLCanvasElement) => void;
  render: (input: FrameInput) => void;
}

const EXTENT: Partial<Record<BodyName, number>> = {
  sun: 3.4,
  saturn: 2.3,
  earth: 1.12,
  neptune: 1.12,
};
const ORBIT_STEPS = 256;

export async function createRenderer(
  gl: WebGLRenderingContext,
  palette: Palette,
  starCount: number,
): Promise<Renderer | null> {
  const pending = [
    compile(gl, STAR_VS, STAR_FS),
    compile(gl, ORBIT_VS, ORBIT_FS),
    ...BODIES.map((name) => compile(gl, BODY_VS, bodyShader(name))),
  ];
  while (!pending.every((job) => job.done())) {
    await new Promise((resolve) => setTimeout(resolve, PENDING_MS));
  }
  const programs = pending.map((job) => job.finish());
  if (programs.some((program) => !program)) return null;
  const [stars, orbits, ...bodyPrograms] = programs as Program[];

  const starBuffer = buffer(gl, buildStars(starCount));
  const ribbon = buffer(gl, buildRibbon(ORBIT_STEPS));
  const quad = buffer(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
  let hasLand = false;

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.LUMINANCE_ALPHA,
    256,
    256,
    0,
    gl.LUMINANCE_ALPHA,
    gl.UNSIGNED_BYTE,
    buildNoise(),
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  let width = 1;
  let height = 1;
  let dpr = 1;
  let seconds = 0;

  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const attribute = (index: number, size: number, stride = 0, offset = 0) => {
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size, gl.FLOAT, false, stride, offset);
  };

  const drawOrbits = (scene: Scene, half: "back" | "front") => {
    const { system } = scene;
    if (!system || system.alpha <= 0) return;
    gl.useProgram(orbits.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, ribbon);
    attribute(orbits.a("aRing"), 2);
    gl.uniform2f(orbits.u("uViewport"), width * dpr, height * dpr);
    gl.uniform2f(orbits.u("uCenter"), system.x * dpr, system.y * dpr);
    gl.uniform1f(orbits.u("uFlat"), system.flat);
    gl.uniform1f(orbits.u("uRoll"), system.roll);
    gl.uniform1f(orbits.u("uHalfWidth"), 0.55 * dpr);
    gl.uniform3fv(orbits.u("uColor"), palette.ink);
    gl.uniform1f(orbits.u("uAlpha"), system.alpha);
    const [axis, from, to] = system.fade;
    gl.uniform3f(orbits.u("uFade"), axis, from * dpr, to * dpr);
    const first = half === "back" ? 0 : ORBIT_STEPS;
    for (const orbit of system.orbits) {
      gl.uniform1f(orbits.u("uRadius"), orbit.radius * dpr);
      const turn = orbit.phase / (Math.PI * 2);
      gl.uniform1f(orbits.u("uPhase"), turn - Math.floor(turn));
      gl.drawArrays(gl.TRIANGLE_STRIP, first, ORBIT_STEPS + 2);
    }
  };

  const drawBody = (body: Body) => {
    const extent = EXTENT[body.name] ?? 1.05;
    const reach = body.r * extent + 2;
    if (
      body.alpha <= 0 ||
      body.x + reach < 0 ||
      body.x - reach > width ||
      body.y + reach < 0 ||
      body.y - reach > height
    ) {
      return;
    }
    const bodies = bodyPrograms[BODIES.indexOf(body.name)];
    gl.useProgram(bodies.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    attribute(bodies.a("aCorner"), 2);
    gl.uniform2f(bodies.u("uViewport"), width * dpr, height * dpr);
    gl.uniform2f(bodies.u("uCenter"), body.x * dpr, body.y * dpr);
    gl.uniform1f(bodies.u("uRadius"), body.r * dpr);
    // Small discs need a wider quad or their soft edge is cut square.
    gl.uniform1f(bodies.u("uExtent"), Math.max(extent, 1 + 1.5 / body.r));
    gl.uniform1f(bodies.u("uAlpha"), body.alpha);
    gl.uniform1f(bodies.u("uTime"), seconds);
    gl.uniform3fv(bodies.u("uBase"), palette[body.name]);
    gl.uniform3fv(bodies.u("uNight"), palette.void);
    const length = Math.hypot(...body.light) || 1;
    gl.uniform3f(
      bodies.u("uLight"),
      body.light[0] / length,
      body.light[1] / length,
      body.light[2] / length,
    );
    // Uploading the row-major matrix as column-major transposes it: view → body.
    gl.uniformMatrix3fv(bodies.u("uToBody"), false, rotationOf(body));
    gl.uniform1i(bodies.u("uNoise"), 0);
    gl.uniform1i(bodies.u("uLand"), 1);
    gl.uniform1f(bodies.u("uHasLand"), hasLand ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  return {
    resize(w, h, ratio) {
      width = w;
      height = h;
      dpr = ratio;
      const canvas = gl.canvas as HTMLCanvasElement;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },

    setLand(mask) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.LUMINANCE,
        gl.LUMINANCE,
        gl.UNSIGNED_BYTE,
        mask,
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      hasLand = true;
    },

    render({ scene, starAlpha, starShare, drift, copy, time }) {
      seconds = time;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (starAlpha > 0) {
        gl.useProgram(stars.program);
        gl.bindBuffer(gl.ARRAY_BUFFER, starBuffer);
        const look = stars.a("aLook");
        attribute(stars.a("aStar"), 3, 20, 0);
        attribute(look, 2, 20, 12);
        gl.uniform1f(stars.u("uDrift"), drift);
        gl.uniform1f(stars.u("uDpr"), dpr);
        gl.uniform2fv(stars.u("uCopy"), copy);
        gl.uniform1f(stars.u("uTime"), time);
        gl.uniform3fv(stars.u("uColor"), palette.ink);
        gl.uniform1f(stars.u("uAlpha"), starAlpha);
        gl.drawArrays(gl.POINTS, 0, Math.floor(starCount * starShare));
        gl.disableVertexAttribArray(look);
      }

      drawOrbits(scene, "back");
      scene.back.forEach(drawBody);
      if (scene.sun) drawBody(scene.sun);
      drawOrbits(scene, "front");
      scene.front.forEach(drawBody);
    },
  };
}
