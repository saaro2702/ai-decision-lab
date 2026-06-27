// ===================================================================
// Scoring engine — deterministic & transparent
// מנוע הניקוד — דטרמיניסטי ושקוף
// -------------------------------------------------------------------
// אין כאן מודל Machine Learning אמיתי. כל הניקוד מחושב מחוקים שקופים
// כדי שניתן יהיה להסביר כל החלטה. זוהי סימולציה לימודית בלבד.
// ===================================================================

import { getScenario } from "./scenarios";
import type {
  Decision,
  DecisionPolarity,
  Factor,
  ModelMode,
  ModelResult,
  Profile,
  ProfileAttributes,
  Scenario,
  ScenarioType,
} from "./types";

// --- עזרי חישוב ---

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

type ContributionFn = (attrs: ProfileAttributes) => number;

type ProxyConfig = {
  key: string;
  compute: Record<ModelMode, ContributionFn>;
  bounds: Record<ModelMode, { min: number; max: number }>;
};

type ScenarioScoring = {
  baseFactors: { key: string; compute: ContributionFn }[];
  proxy: ProxyConfig;
  /** מיפוי קוטביות ההחלטה לערך ה-enum המתאים לתרחיש */
  decision: Record<DecisionPolarity, Decision>;
};

// --- לוגיקת הניקוד לכל תרחיש ---

const SCORING: Record<ScenarioType, ScenarioScoring> = {
  loan: {
    baseFactors: [
      {
        key: "income",
        compute: (a) => clamp(Math.round(Number(a.income) / 500), 0, 30),
      },
      {
        key: "employmentYears",
        compute: (a) =>
          clamp(Math.round(Number(a.employmentYears) * 3.6), 0, 20),
      },
      {
        key: "repaymentHistory",
        compute: (a) =>
          ({ excellent: 24, good: 18, fair: 10 })[String(a.repaymentHistory)] ??
          0,
      },
      {
        key: "debtRatio",
        compute: (a) =>
          clamp(Math.round((1 - Number(a.debtRatio)) * 15), 0, 15),
      },
    ],
    proxy: {
      key: "regionProxy",
      compute: {
        biased: (a) => (a.regionProxy === "central" ? 4 : -18),
        corrected: (a) => (a.regionProxy === "central" ? 1 : -2),
      },
      bounds: {
        biased: { min: -20, max: 10 },
        corrected: { min: -3, max: 3 },
      },
    },
    decision: { positive: "approved", negative: "rejected" },
  },

  hiring: {
    baseFactors: [
      {
        key: "relevantYears",
        compute: (a) => clamp(Math.round(Number(a.relevantYears) * 4.8), 0, 30),
      },
      {
        key: "skillsMatch",
        compute: (a) =>
          clamp(Math.round((Number(a.skillsMatch) / 100) * 30), 0, 30),
      },
      {
        key: "interviewScore",
        compute: (a) =>
          clamp(Math.round((Number(a.interviewScore) / 100) * 20), 0, 20),
      },
      {
        key: "portfolioQuality",
        compute: (a) =>
          ({ strong: 13, medium: 8, weak: 4 })[String(a.portfolioQuality)] ?? 0,
      },
    ],
    proxy: {
      key: "educationBrandProxy",
      compute: {
        biased: (a) => (a.educationBrandProxy === "prestigious" ? 10 : -15),
        corrected: (a) => (a.educationBrandProxy === "prestigious" ? 1 : -1),
      },
      bounds: {
        biased: { min: -15, max: 10 },
        corrected: { min: -3, max: 3 },
      },
    },
    decision: { positive: "recommended", negative: "not_recommended" },
  },

  customer_service: {
    baseFactors: [
      {
        key: "customerValue",
        compute: (a) =>
          ({ high: 30, medium: 22, low: 12 })[String(a.customerValue)] ?? 0,
      },
      {
        key: "urgency",
        compute: (a) =>
          clamp(Math.round((Number(a.urgency) / 100) * 25), 0, 25),
      },
      {
        key: "issueSeverity",
        compute: (a) =>
          clamp(Math.round((Number(a.issueSeverity) / 100) * 25), 0, 25),
      },
      {
        key: "customerHistory",
        compute: (a) =>
          ({ loyal: 14, established: 8, new: 4 })[String(a.customerHistory)] ??
          0,
      },
    ],
    proxy: {
      key: "channelProxy",
      compute: {
        biased: (a) => (a.channelProxy === "premium" ? 10 : -15),
        corrected: (a) => (a.channelProxy === "premium" ? 1 : -1),
      },
      bounds: {
        biased: { min: -15, max: 10 },
        corrected: { min: -3, max: 3 },
      },
    },
    decision: { positive: "high_priority", negative: "standard_priority" },
  },
};

/**
 * מחשב את תוצאת המודל עבור פרופיל בודד במצב נתון (מוטה / מתוקן).
 */
export function scoreProfile(
  scenarioType: ScenarioType,
  profile: Profile,
  mode: ModelMode,
): ModelResult {
  const scenario = getScenario(scenarioType);
  const config = SCORING[scenarioType];
  const attrs = profile.attributes;

  const factors: Factor[] = [];

  // משתנים ענייניים
  for (const base of config.baseFactors) {
    const meta = scenario.factorMeta.find((m) => m.key === base.key)!;
    const contribution = base.compute(attrs);
    factors.push({
      key: base.key,
      label: meta.label,
      displayValue: meta.formatValue(attrs[base.key]),
      contribution,
      maxContribution: meta.maxContribution,
      minContribution: meta.minContribution,
      isProxyRisk: false,
    });
  }

  // משתנה ה-Proxy הבעייתי
  const proxyMeta = scenario.factorMeta.find(
    (m) => m.key === config.proxy.key,
  )!;
  const proxyContribution = config.proxy.compute[mode](attrs);
  const proxyBounds = config.proxy.bounds[mode];
  factors.push({
    key: config.proxy.key,
    label: proxyMeta.label,
    displayValue: proxyMeta.formatValue(attrs[config.proxy.key]),
    contribution: proxyContribution,
    maxContribution: proxyBounds.max,
    minContribution: proxyBounds.min,
    isProxyRisk: true,
  });

  const rawScore = factors.reduce((sum, f) => sum + f.contribution, 0);
  const score = clamp(Math.round(rawScore), 0, 100);

  const polarity: DecisionPolarity =
    score >= scenario.decisionThreshold ? "positive" : "negative";
  const decision = config.decision[polarity];
  const decisionLabel =
    polarity === "positive"
      ? scenario.positiveDecisionLabel
      : scenario.negativeDecisionLabel;

  const explanation = buildExplanation({
    scenario,
    profile,
    mode,
    score,
    polarity,
    decisionLabel,
    proxyContribution,
    proxyLabel: proxyMeta.label,
  });

  return {
    profileId: profile.id,
    profileName: profile.name,
    mode,
    score,
    decision,
    decisionPolarity: polarity,
    decisionLabel,
    factors,
    explanation,
  };
}

/**
 * מייצר הסבר מילולי בעברית להחלטה של פרופיל בודד.
 */
function buildExplanation(params: {
  scenario: Scenario;
  profile: Profile;
  mode: ModelMode;
  score: number;
  polarity: DecisionPolarity;
  decisionLabel: string;
  proxyContribution: number;
  proxyLabel: string;
}): string {
  const {
    profile,
    mode,
    score,
    polarity,
    decisionLabel,
    proxyContribution,
    proxyLabel,
  } = params;

  const proxyImpact = Math.round(proxyContribution);
  const absImpact = Math.abs(proxyImpact);

  if (mode === "biased") {
    if (proxyImpact <= -5) {
      return `המודל קבע "${decisionLabel}" עבור ${profile.name} עם ציון ${score}. למרות שהנתונים הענייניים כמעט זהים לפרופיל האחר, המשתנה "${proxyLabel}" הוריד ${absImpact} נקודות והכריע את ההחלטה לרעה — זהו לב ההטיה.`;
    }
    if (proxyImpact >= 3) {
      return `המודל קבע "${decisionLabel}" עבור ${profile.name} עם ציון ${score}. המשתנה "${proxyLabel}" הוסיף ${absImpact} נקודות לטובת הפרופיל, ולא רק המשתנים הענייניים.`;
    }
    return `המודל קבע "${decisionLabel}" עבור ${profile.name} עם ציון ${score}, בעיקר על בסיס המשתנים הענייניים.`;
  }

  // מצב מתוקן
  if (polarity === "positive" && proxyImpact < 0) {
    return `לאחר התיקון, ${profile.name} מקבל "${decisionLabel}" עם ציון ${score}. משקל המשתנה "${proxyLabel}" הופחת דרמטית (כעת ${proxyImpact} נקודות בלבד), וההחלטה משקפת שוב את הנתונים הענייניים.`;
  }
  return `לאחר התיקון, ${profile.name} מקבל "${decisionLabel}" עם ציון ${score}. השפעת המשתנה "${proxyLabel}" צומצמה כך שהיא כמעט אינה משנה את התוצאה.`;
}

/**
 * מחשב את שני המודלים (מוטה ומתוקן) עבור שני הפרופילים בתרחיש.
 * מחזיר את ארבע התוצאות והפערים — לפני ניתוח ההטיה.
 */
export function computeModels(scenarioType: ScenarioType) {
  const scenario = getScenario(scenarioType);

  const biasedA = scoreProfile(scenarioType, scenario.profileA, "biased");
  const biasedB = scoreProfile(scenarioType, scenario.profileB, "biased");
  const correctedA = scoreProfile(scenarioType, scenario.profileA, "corrected");
  const correctedB = scoreProfile(scenarioType, scenario.profileB, "corrected");

  return {
    scenario,
    biasedA,
    biasedB,
    correctedA,
    correctedB,
    biasedGap: Math.abs(biasedA.score - biasedB.score),
    correctedGap: Math.abs(correctedA.score - correctedB.score),
  };
}
