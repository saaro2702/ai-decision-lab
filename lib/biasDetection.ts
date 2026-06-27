// ===================================================================
// Bias detection & simulation assembly
// זיהוי הטיה והרכבת הסימולציה המלאה
// ===================================================================

import { computeModels } from "./scoring";
import type {
  BiasAnalysis,
  ModelResult,
  ScenarioType,
  SimulationResult,
} from "./types";

/** סף הפער (בנקודות) שמעליו נחשב פער "משמעותי" */
const SIGNIFICANT_GAP = 10;

/**
 * מזהה חשש להטיה אלגוריתמית על בסיס השוואת המודל המוטה והמתוקן.
 *
 * הלוגיקה (לפי ה-spec):
 *   1. שני הפרופילים נבדלים בעיקר במשתנה ה-Proxy.
 *   2. המודל המוטה יוצר פער ציונים גדול או החלטות שונות.
 *   3. המודל המתוקן מצמצם את הפער / מיישר את ההחלטה הלא-הוגנת.
 */
export function analyzeBias(
  biasedA: ModelResult,
  biasedB: ModelResult,
  correctedA: ModelResult,
  correctedB: ModelResult,
  proxyName: string,
): BiasAnalysis {
  const biasedGap = Math.abs(biasedA.score - biasedB.score);
  const correctedGap = Math.abs(correctedA.score - correctedB.score);

  const differentDecisionInBiased = biasedA.decision !== biasedB.decision;
  const decisionsAlignedAfterCorrection =
    correctedA.decision === correctedB.decision;

  const detected =
    differentDecisionInBiased ||
    (biasedGap >= SIGNIFICANT_GAP && correctedGap < biasedGap);

  const gapReductionPercent =
    biasedGap > 0
      ? Math.round(((biasedGap - correctedGap) / biasedGap) * 100)
      : 0;

  // תרומת המשתנה הבעייתי לפער בין הפרופילים (הפרש תרומות ה-Proxy)
  const proxyA = biasedA.factors.find((f) => f.isProxyRisk)?.contribution ?? 0;
  const proxyB = biasedB.factors.find((f) => f.isProxyRisk)?.contribution ?? 0;
  const proxyPenaltyPoints = Math.round(Math.abs(proxyA - proxyB));

  const headline = detected
    ? "זוהה חשש להטיה אלגוריתמית"
    : "לא זוהתה הטיה משמעותית";

  const explanation = detected
    ? buildBiasExplanation({
        proxyName,
        proxyPenaltyPoints,
        biasedGap,
        correctedGap,
        gapReductionPercent,
        differentDecisionInBiased,
        decisionsAlignedAfterCorrection,
      })
    : `שני הפרופילים קיבלו החלטה דומה ופער הציונים נשאר קטן (${biasedGap} נקודות). בתרחיש זה המשתנה "${proxyName}" לא הכריע את ההחלטה.`;

  return {
    detected,
    biasedGap,
    correctedGap,
    gapReductionPercent,
    differentDecisionInBiased,
    decisionsAlignedAfterCorrection,
    proxyPenaltyPoints,
    explanation,
    headline,
  };
}

function buildBiasExplanation(params: {
  proxyName: string;
  proxyPenaltyPoints: number;
  biasedGap: number;
  correctedGap: number;
  gapReductionPercent: number;
  differentDecisionInBiased: boolean;
  decisionsAlignedAfterCorrection: boolean;
}): string {
  const {
    proxyName,
    proxyPenaltyPoints,
    biasedGap,
    correctedGap,
    gapReductionPercent,
    differentDecisionInBiased,
    decisionsAlignedAfterCorrection,
  } = params;

  const parts: string[] = [];

  // כשהפרופילים זהים בכל המשתנים הענייניים, הפער נובע כולו מה-Proxy
  const sourcePhrase = proxyPenaltyPoints >= biasedGap ? "כולו" : "כמעט כולו";

  parts.push(
    `המודל המוטה נתן משקל גבוה למשתנה "${proxyName}", שהוא משתנה Proxy: הוא נראה עסקי או טכני, אך בפועל עלול לשקף דפוס היסטורי בעייתי.`,
  );

  if (differentDecisionInBiased) {
    parts.push(
      `כתוצאה מכך, שני פרופילים כמעט זהים קיבלו החלטות הפוכות — פער של ${biasedGap} נקודות שנבע ${sourcePhrase} מהמשתנה הזה (${proxyPenaltyPoints} נקודות).`,
    );
  } else {
    parts.push(
      `כתוצאה מכך נוצר פער של ${biasedGap} נקודות בין שני פרופילים כמעט זהים, שמקורו במשתנה הזה (${proxyPenaltyPoints} נקודות).`,
    );
  }

  if (decisionsAlignedAfterCorrection) {
    parts.push(
      `במודל המתוקן הפחתנו את משקל המשתנה: הפער ירד ל-${correctedGap} נקודות (צמצום של ${gapReductionPercent}%) ושני הפרופילים קיבלו את אותה החלטה הוגנת.`,
    );
  } else {
    parts.push(
      `במודל המתוקן הפחתנו את משקל המשתנה והפער ירד ל-${correctedGap} נקודות (צמצום של ${gapReductionPercent}%).`,
    );
  }

  return parts.join(" ");
}

/**
 * מריץ סימולציה מלאה עבור תרחיש: מודל מוטה, מודל מתוקן וניתוח הטיה.
 */
export function runSimulation(scenarioType: ScenarioType): SimulationResult {
  const {
    scenario,
    biasedA,
    biasedB,
    correctedA,
    correctedB,
    biasedGap,
    correctedGap,
  } = computeModels(scenarioType);

  const bias = analyzeBias(
    biasedA,
    biasedB,
    correctedA,
    correctedB,
    scenario.proxyName,
  );

  return {
    scenarioType,
    biased: { profileA: biasedA, profileB: biasedB, gap: biasedGap },
    corrected: { profileA: correctedA, profileB: correctedB, gap: correctedGap },
    bias,
  };
}
