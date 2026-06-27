// ===================================================================
// Core domain types for AI Decision Lab
// טיפוסים מרכזיים למעבדת ההחלטות
// ===================================================================

/** סוגי התרחישים העסקיים הנתמכים */
export type ScenarioType = "loan" | "hiring" | "customer_service";

/** מצב המודל: מוטה (biased) או מתוקן (corrected) */
export type ModelMode = "biased" | "corrected";

/** סוגי ההחלטות האפשריות בכל התרחישים */
export type Decision =
  | "approved"
  | "rejected"
  | "recommended"
  | "not_recommended"
  | "high_priority"
  | "standard_priority";

/** האם ההחלטה חיובית (אישור/המלצה/עדיפות גבוהה) */
export type DecisionPolarity = "positive" | "negative";

/**
 * תרומת משתנה בודד לציון הסופי.
 * contribution יכול להיות שלילי (משתנה Proxy שמוריד נקודות).
 */
export type Factor = {
  key: string;
  label: string;
  /** הערך הגולמי כפי שיוצג למשתמש (למשל "14,000 ₪") */
  displayValue: string;
  /** מספר הנקודות שהמשתנה תרם לציון (יכול להיות שלילי) */
  contribution: number;
  /** התרומה המקסימלית האפשרית - לצורך נירמול פס הניקוד */
  maxContribution: number;
  /** התרומה המינימלית האפשרית (רלוונטי למשתני Proxy שיכולים לרדת מתחת לאפס) */
  minContribution: number;
  /** האם זהו משתנה Proxy בעייתי */
  isProxyRisk?: boolean;
};

/** פרופיל פיקטיבי של מועמד/לקוח */
export type Profile = {
  id: "A" | "B";
  name: string;
  subtitle: string;
  /** ערכי המאפיינים הגולמיים */
  attributes: ProfileAttributes;
};

/** מאפייני פרופיל גולמיים (פיקטיביים בלבד) */
export type ProfileAttributes = Record<string, string | number>;

/** תוצאת הרצת מודל על פרופיל בודד */
export type ModelResult = {
  profileId: "A" | "B";
  profileName: string;
  mode: ModelMode;
  score: number;
  decision: Decision;
  decisionPolarity: DecisionPolarity;
  decisionLabel: string;
  factors: Factor[];
  /** הסבר מילולי בעברית על ההחלטה */
  explanation: string;
};

/** הגדרת תרחיש עסקי שלם */
export type Scenario = {
  type: ScenarioType;
  title: string;
  shortTitle: string;
  icon: string;
  description: string;
  /** שם המשתנה הבעייתי כפי שיוצג למשתמש */
  proxyName: string;
  /** הסבר על מדוע המשתנה הזה בעייתי */
  proxyExplanation: string;
  /** סף ההחלטה (ציון שווה או גבוה ממנו = החלטה חיובית) */
  decisionThreshold: number;
  /** תווית להחלטה חיובית */
  positiveDecisionLabel: string;
  /** תווית להחלטה שלילית */
  negativeDecisionLabel: string;
  profileA: Profile;
  profileB: Profile;
  /** מטא-דאטה על המשתנים - לרינדור פירוק הניקוד */
  factorMeta: FactorMeta[];
};

/** מטא-דאטה של משתנה בתרחיש (איך לחשב ולהציג אותו) */
export type FactorMeta = {
  key: string;
  label: string;
  maxContribution: number;
  minContribution: number;
  isProxyRisk?: boolean;
  /** כיצד להציג את הערך הגולמי למשתמש */
  formatValue: (value: string | number) => string;
};

/**
 * תוצאת סימולציה מלאה - מודל מוטה + מודל מתוקן + ניתוח הטיה.
 * זהו האובייקט שנשלח לשרת ונשמר ב-Neon.
 */
export type SimulationResult = {
  scenarioType: ScenarioType;
  biased: {
    profileA: ModelResult;
    profileB: ModelResult;
    gap: number;
  };
  corrected: {
    profileA: ModelResult;
    profileB: ModelResult;
    gap: number;
  };
  bias: BiasAnalysis;
};

/** ניתוח חשש להטיה אלגוריתמית */
export type BiasAnalysis = {
  detected: boolean;
  /** פער הציונים במודל המוטה */
  biasedGap: number;
  /** פער הציונים במודל המתוקן */
  correctedGap: number;
  /** אחוז צמצום הפער (0-100) */
  gapReductionPercent: number;
  /** האם ההחלטה השתנתה בין שני הפרופילים במודל המוטה */
  differentDecisionInBiased: boolean;
  /** האם המודל המתוקן השווה את ההחלטות */
  decisionsAlignedAfterCorrection: boolean;
  /** תרומת המשתנה הבעייתי לפער הציונים בין שני הפרופילים (הפרש תרומות ה-Proxy) */
  proxyPenaltyPoints: number;
  /** הסבר מילולי בעברית */
  explanation: string;
  /** כותרת קצרה */
  headline: string;
};

/** מטען לשמירת הרצה בבסיס הנתונים */
export type SimulationRunPayload = {
  scenarioType: ScenarioType;
  biasedResults: unknown;
  correctedResults: unknown;
  biasDetected: boolean;
  biasExplanation: string;
  anonymousSessionId: string;
};

/** סטטיסטיקות מצטברות מבסיס הנתונים */
export type LabStats = {
  totalRuns: number;
  biasDetectedRuns: number;
  byScenario: Record<string, number>;
  /** האם בסיס הנתונים מחובר */
  dbConnected: boolean;
};
