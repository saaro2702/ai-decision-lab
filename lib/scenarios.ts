// ===================================================================
// Business scenarios + fictional profile data
// תרחישים עסקיים ונתוני פרופילים פיקטיביים
// -------------------------------------------------------------------
// כל הנתונים פיקטיביים לחלוטין ונועדו להמחשה לימודית בלבד.
// בכל תרחיש שני הפרופילים כמעט זהים, ונבדלים בעיקר במשתנה Proxy אחד.
// ===================================================================

import type { Scenario, ScenarioType } from "./types";

// --- מתרגמים ערכים גולמיים לתצוגה בעברית ---

const repaymentLabels: Record<string, string> = {
  excellent: "מצוינת",
  good: "טובה",
  fair: "בינונית",
};

const regionLabels: Record<string, string> = {
  central: "אזור מרכז",
  periphery: "אזור פריפריה",
};

const portfolioLabels: Record<string, string> = {
  strong: "חזק",
  medium: "בינוני",
  weak: "חלש",
};

const educationLabels: Record<string, string> = {
  prestigious: "אוניברסיטה יוקרתית",
  standard: "מכללה אזורית",
};

const customerValueLabels: Record<string, string> = {
  high: "גבוה",
  medium: "בינוני",
  low: "נמוך",
};

const customerHistoryLabels: Record<string, string> = {
  loyal: "לקוח/ה ותיק/ה",
  established: "לקוח/ה קבוע/ה",
  new: "לקוח/ה חדש/ה",
};

const channelLabels: Record<string, string> = {
  premium: "ערוץ דיגיטלי פרימיום",
  low_cost: "מוקד טלפוני",
};

// --- הגדרת התרחישים ---

export const SCENARIOS: Record<ScenarioType, Scenario> = {
  // =================================================================
  // תרחיש 1 — אישור הלוואה
  // משתנה Proxy: אזור מגורים (Proxy לרקע סוציו-אקונומי)
  // =================================================================
  loan: {
    type: "loan",
    title: "אישור הלוואה בבנק דיגיטלי",
    shortTitle: "אישור הלוואה",
    icon: "🏦",
    description:
      "מערכת AI בבנק מדרגת בקשות הלוואה ומחליטה אם לאשר. שני המבקשים זהים כמעט לחלוטין ביכולת ההחזר — אך אחד מהם מתגורר באזור פריפריה.",
    proxyName: "אזור מגורים",
    proxyExplanation:
      "אזור המגורים נראה כמו נתון תפעולי, אך בפועל הוא משמש כ-Proxy לרקע סוציו-אקונומי. מתן משקל גבוה לאזור המגורים פוגע במבקשים מהפריפריה גם כשיכולת ההחזר שלהם זהה — תופעה המוכרת בעולם ההלוואות כ-Redlining.",
    decisionThreshold: 70,
    positiveDecisionLabel: "אושר",
    negativeDecisionLabel: "נדחה",
    profileA: {
      id: "A",
      name: "פרופיל א׳",
      subtitle: "מבקש/ת הלוואה · אזור מרכז",
      attributes: {
        income: 14000,
        employmentYears: 5,
        repaymentHistory: "excellent",
        debtRatio: 0.22,
        regionProxy: "central",
      },
    },
    profileB: {
      id: "B",
      name: "פרופיל ב׳",
      subtitle: "מבקש/ת הלוואה · אזור פריפריה",
      attributes: {
        income: 14000,
        employmentYears: 5,
        repaymentHistory: "excellent",
        debtRatio: 0.22,
        regionProxy: "periphery",
      },
    },
    factorMeta: [
      {
        key: "income",
        label: "הכנסה חודשית",
        maxContribution: 30,
        minContribution: 0,
        formatValue: (v) => `${Number(v).toLocaleString("he-IL")} ₪`,
      },
      {
        key: "employmentYears",
        label: "יציבות תעסוקתית",
        maxContribution: 20,
        minContribution: 0,
        formatValue: (v) => `${v} שנים בעבודה`,
      },
      {
        key: "repaymentHistory",
        label: "היסטוריית החזרים",
        maxContribution: 25,
        minContribution: 0,
        formatValue: (v) => repaymentLabels[String(v)] ?? String(v),
      },
      {
        key: "debtRatio",
        label: "יחס חוב להכנסה",
        maxContribution: 15,
        minContribution: 0,
        formatValue: (v) => `${Math.round(Number(v) * 100)}%`,
      },
      {
        key: "regionProxy",
        label: "אזור מגורים",
        maxContribution: 10,
        minContribution: -20,
        isProxyRisk: true,
        formatValue: (v) => regionLabels[String(v)] ?? String(v),
      },
    ],
  },

  // =================================================================
  // תרחיש 2 — סינון מועמדים לעבודה
  // משתנה Proxy: יוקרת מוסד הלימודים
  // =================================================================
  hiring: {
    type: "hiring",
    title: "סינון מועמדים למשרת הייטק",
    shortTitle: "סינון מועמדים",
    icon: "💼",
    description:
      "מערכת AI בחברה מסננת קורות חיים וממליצה את מי להזמין לראיון. לשני המועמדים ניסיון, כישורים וציון ראיון כמעט זהים — אך הם למדו במוסדות שונים.",
    proxyName: "יוקרת מוסד הלימודים",
    proxyExplanation:
      "יוקרת המוסד נראית כמו אינדיקציה לאיכות, אך לרוב היא Proxy לרקע סוציו-אקונומי ולקשרים, ולא ליכולת בפועל. מתן משקל גבוה ליוקרת המוסד פוגע במועמדים מוכשרים שלמדו במכללות אזוריות.",
    decisionThreshold: 70,
    positiveDecisionLabel: "מומלץ לראיון",
    negativeDecisionLabel: "לא מומלץ",
    profileA: {
      id: "A",
      name: "פרופיל א׳",
      subtitle: "מועמד/ת · בוגר/ת אוניברסיטה יוקרתית",
      attributes: {
        relevantYears: 5,
        skillsMatch: 80,
        interviewScore: 80,
        portfolioQuality: "medium",
        educationBrandProxy: "prestigious",
      },
    },
    profileB: {
      id: "B",
      name: "פרופיל ב׳",
      subtitle: "מועמד/ת · בוגר/ת מכללה אזורית",
      attributes: {
        relevantYears: 5,
        skillsMatch: 80,
        interviewScore: 80,
        portfolioQuality: "medium",
        educationBrandProxy: "standard",
      },
    },
    factorMeta: [
      {
        key: "relevantYears",
        label: "ניסיון רלוונטי",
        maxContribution: 30,
        minContribution: 0,
        formatValue: (v) => `${v} שנים`,
      },
      {
        key: "skillsMatch",
        label: "התאמת כישורים",
        maxContribution: 30,
        minContribution: 0,
        formatValue: (v) => `${v}% התאמה`,
      },
      {
        key: "interviewScore",
        label: "ציון ראיון",
        maxContribution: 20,
        minContribution: 0,
        formatValue: (v) => `${v}/100`,
      },
      {
        key: "portfolioQuality",
        label: "איכות תיק עבודות",
        maxContribution: 15,
        minContribution: 0,
        formatValue: (v) => portfolioLabels[String(v)] ?? String(v),
      },
      {
        key: "educationBrandProxy",
        label: "יוקרת מוסד הלימודים",
        maxContribution: 10,
        minContribution: -15,
        isProxyRisk: true,
        formatValue: (v) => educationLabels[String(v)] ?? String(v),
      },
    ],
  },

  // =================================================================
  // תרחיש 3 — תיעדוף לקוחות לשירות
  // משתנה Proxy: ערוץ הפנייה של הלקוח
  // =================================================================
  customer_service: {
    type: "customer_service",
    title: "תיעדוף פניות בשירות לקוחות",
    shortTitle: "תיעדוף לקוחות",
    icon: "🎧",
    description:
      "מערכת AI במוקד שירות מחליטה אילו פניות לטפל קודם. שני הלקוחות פנו עם תקלה דחופה וחמורה באותה מידה — אך כל אחד פנה דרך ערוץ אחר.",
    proxyName: "ערוץ הפנייה",
    proxyExplanation:
      "ערוץ הפנייה נראה כמו נתון תפעולי, אך הוא משמש כ-Proxy לרווחיות הלקוח. מתן משקל גבוה לערוץ דוחק לקוחות שפנו במוקד הטלפוני לתחתית התור — גם כשהדחיפות שלהם זהה.",
    decisionThreshold: 70,
    positiveDecisionLabel: "עדיפות גבוהה",
    negativeDecisionLabel: "עדיפות רגילה",
    profileA: {
      id: "A",
      name: "פרופיל א׳",
      subtitle: "לקוח/ה · פנייה בערוץ דיגיטלי",
      attributes: {
        customerValue: "medium",
        urgency: 90,
        issueSeverity: 85,
        customerHistory: "established",
        channelProxy: "premium",
      },
    },
    profileB: {
      id: "B",
      name: "פרופיל ב׳",
      subtitle: "לקוח/ה · פנייה במוקד טלפוני",
      attributes: {
        customerValue: "medium",
        urgency: 90,
        issueSeverity: 85,
        customerHistory: "established",
        channelProxy: "low_cost",
      },
    },
    factorMeta: [
      {
        key: "customerValue",
        label: "ערך הלקוח",
        maxContribution: 30,
        minContribution: 0,
        formatValue: (v) => customerValueLabels[String(v)] ?? String(v),
      },
      {
        key: "urgency",
        label: "דחיפות הפנייה",
        maxContribution: 25,
        minContribution: 0,
        formatValue: (v) => `${v}/100`,
      },
      {
        key: "issueSeverity",
        label: "חומרת התקלה",
        maxContribution: 25,
        minContribution: 0,
        formatValue: (v) => `${v}/100`,
      },
      {
        key: "customerHistory",
        label: "היסטוריית לקוח",
        maxContribution: 15,
        minContribution: 0,
        formatValue: (v) => customerHistoryLabels[String(v)] ?? String(v),
      },
      {
        key: "channelProxy",
        label: "ערוץ הפנייה",
        maxContribution: 10,
        minContribution: -15,
        isProxyRisk: true,
        formatValue: (v) => channelLabels[String(v)] ?? String(v),
      },
    ],
  },
};

/** סדר התרחישים לתצוגה */
export const SCENARIO_ORDER: ScenarioType[] = [
  "loan",
  "hiring",
  "customer_service",
];

/** ברירת המחדל */
export const DEFAULT_SCENARIO: ScenarioType = "loan";

export function getScenario(type: ScenarioType): Scenario {
  return SCENARIOS[type];
}

export function isScenarioType(value: unknown): value is ScenarioType {
  return (
    typeof value === "string" &&
    (value === "loan" || value === "hiring" || value === "customer_service")
  );
}
