export type RiskLevel = "low" | "moderate" | "high";

export interface Risk {
  score: number;
  level: RiskLevel;
  diabetes: RiskLevel;
  hypertension: RiskLevel;
  heart: RiskLevel;
}

const BASE_SCORE = 1; // lifestyle questions

/** Demo thresholds. The Dart sample in dartCodeSnippets.ts uses the same ones. */
export function scoreRisk(glucose: number, systolic: number): Risk {
  const diabetes: RiskLevel =
    glucose >= 126 ? "high" : glucose >= 100 ? "moderate" : "low";
  const hypertension: RiskLevel =
    systolic >= 140 ? "high" : systolic >= 130 ? "moderate" : "low";
  const score =
    BASE_SCORE +
    { high: 6, moderate: 3, low: 0 }[diabetes] +
    { high: 5, moderate: 3, low: 0 }[hypertension];

  return {
    score,
    level: score >= 8 ? "high" : score >= 4 ? "moderate" : "low",
    diabetes,
    hypertension,
    heart: hypertension === "high" ? "moderate" : "low",
  };
}
