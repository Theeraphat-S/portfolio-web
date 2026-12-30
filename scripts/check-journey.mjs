// Run with: node scripts/check-journey.mjs
import assert from "node:assert/strict";
import { project, restAt, sceneAt } from "../src/components/orbital/journey.ts";

const SIZES = [
  [1920, 1080, true],
  [1440, 900, true],
  [1024, 768, true],
  [768, 1024, false],
  [375, 812, false],
];
const HOME = { neptune: 1, saturn: 2, jupiter: 3, mars: 4, earth: 5 };

for (const [width, height, wide] of SIZES) {
  const at = (position) =>
    sceneAt({
      position,
      width,
      height,
      wide,
      scrolled: 0,
      fadeIn: 1,
      swing: 0,
    });
  const visible = ({ x, y, r, alpha }) =>
    alpha > 0.02 && x + r > 0 && x - r < width && y + r > 0 && y - r < height;
  const where = (p) => `${width}x${height} at ${p.toFixed(2)}`;

  assert.equal([...at(0).back, ...at(0).front].length, 8, "eight planets");

  if (wide) {
    // Idle orbits run for as long as the page is open; none may light up behind the Hero copy.
    const right = Math.max(0, (width - 1152) / 2) + 608;
    for (let time = 0; time < 1200; time += 2) {
      const { back, front } = sceneAt({
        position: 0,
        width,
        height,
        wide,
        scrolled: 0,
        fadeIn: 1,
        swing: 0,
        time,
      });
      for (const { name, x, y, r, alpha } of [...back, ...front]) {
        const behind = x - r < right && y + r > 204;
        assert.ok(
          !behind || alpha < 0.05,
          `${width}x${height} after ${time}s: ${name} is behind the copy`,
        );
      }
    }
  }

  let before = null;
  for (let p = 1.2; p <= 6; p += 0.01) {
    const scene = at(p);
    assert.equal(scene.system, null, `${where(p)}: hero system left behind`);
    for (const body of scene.front) {
      for (const value of [body.x, body.y, body.r, body.alpha]) {
        assert.ok(Number.isFinite(value), `${where(p)}: ${body.name}`);
      }
      if (!visible(body)) continue;
      const chapter = HOME[body.name];
      assert.ok(
        p > chapter - 0.3 && p < chapter + 1.01,
        `${where(p)}: ${body.name} is out of its chapter`,
      );
      const previous = before?.front.find((b) => b.name === body.name);
      if (!previous) {
        assert.ok(
          body.alpha < 0.35 || body.y - body.r > height * 0.9 || p < 1.22,
          `${where(p)}: ${body.name} pops in`,
        );
      }
    }
    before = scene;
  }
}

const [x, , facing] = project(
  { x: 0, y: 0, r: 1, spin: -99, pitch: 0, roll: 0 },
  [Math.sin((99 * Math.PI) / 180), 0, Math.cos((99 * Math.PI) / 180)],
);
assert.ok(Math.abs(x) < 1e-9 && facing > 0.999, "spin -lon faces lon");
assert.equal(restAt(0.5), 0);
assert.equal(restAt(6), 5.7);
console.log("journey ok");
