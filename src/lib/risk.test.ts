import assert from "node:assert/strict";
import { test } from "node:test";
import { DART_SNIPPETS } from "../data/dartCodeSnippets.ts";
import { BEATS_BY_PROJECT } from "../data/scrollytellingBeats.ts";
import { scoreRisk } from "./risk.ts";

test("each threshold changes the result at the right number", () => {
  const cases: [
    glucose: number,
    systolic: number,
    score: number,
    level: string,
  ][] = [
    [99, 129, 1, "low"],
    [100, 129, 4, "moderate"],
    [125, 130, 7, "moderate"],
    [126, 129, 7, "moderate"],
    [99, 140, 6, "moderate"],
    [126, 130, 10, "high"],
    [126, 140, 12, "high"],
  ];
  for (const [glucose, systolic, score, level] of cases) {
    const risk = scoreRisk(glucose, systolic);
    assert.deepEqual([risk.score, risk.level], [score, level]);
  }
});

test("the story shows the score the simulator gives", () => {
  const [, scored, saved] = BEATS_BY_PROJECT["ncds-screening"];
  const { glucose, systolic, totalScore, tier } = scored.streamPayload;
  const risk = scoreRisk(Number(glucose), Number(systolic));
  assert.equal(risk.score, totalScore);
  assert.equal(risk.level.toUpperCase(), tier);
  assert.equal(saved.streamPayload.totalScore, totalScore);
});

test("the Dart sample keeps the same thresholds and points", () => {
  const { code } = DART_SNIPPETS["ncds-screening"];
  for (const rule of [
    ">= 126 => RiskTier.high",
    ">= 100 => RiskTier.moderate",
    "systolic: >= 140",
    "systolic: >= 130",
    "RiskTier.high => 6",
    "RiskTier.high => 5",
    ">= 8 => RiskTier.high",
    ">= 4 => RiskTier.moderate",
    "baseScore = 1;",
  ]) {
    assert.ok(code.includes(rule), `Dart sample lost "${rule}"`);
  }
});
