import assert from "node:assert/strict";
import { test } from "node:test";
import { flapFrame, flapSteps } from "./splitFlap.ts";

test("the board settles on the padded name in its last step", () => {
  for (const [text, width] of [
    ["CartUpdatedState", 22],
    ["WebViewMenuLoadedState", 22],
    ["A", 1],
  ] as const) {
    assert.equal(
      flapFrame(text, width, flapSteps(width)),
      text.padEnd(width, " "),
    );
  }
});

test("cells settle from the left and never change the width", () => {
  const frame = flapFrame("StreakCountState", 22, 8);
  assert.equal(frame.length, 22);
  assert.ok(frame.startsWith("StreakCou"));
  assert.notEqual(frame, "StreakCountState".padEnd(22, " "));
});
