// ===================================================================
// Neon Postgres persistence layer (server-side only)
// שכבת השמירה ל-Neon — צד שרת בלבד
// -------------------------------------------------------------------
// השכבה עמידה: אם אין DATABASE_URL, האפליקציה ממשיכה לעבוד במלואה
// ופשוט לא שומרת הרצות. כך הדמו תמיד עובד, עם או בלי בסיס נתונים.
// ===================================================================

import { neon } from "@neondatabase/serverless";
import type { LabStats, SimulationRunPayload } from "./types";

let schemaReady = false;

/** האם הוגדר חיבור לבסיס נתונים */
export function isDbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

/** מחזיר לקוח SQL של Neon, או null אם אין חיבור מוגדר */
function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return neon(url);
}

/** טיפוס לקוח ה-SQL של Neon (לא-null) */
type NeonSql = NonNullable<ReturnType<typeof getSql>>;

/** יוצר את הטבלה אם אינה קיימת (idempotent, פעם אחת לכל ריצה) */
async function ensureSchema(sql: NeonSql): Promise<void> {
  if (schemaReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS simulation_runs (
      id TEXT PRIMARY KEY,
      scenario_type TEXT NOT NULL,
      anonymous_session_id TEXT,
      biased_results JSONB NOT NULL,
      corrected_results JSONB NOT NULL,
      bias_detected BOOLEAN NOT NULL DEFAULT FALSE,
      bias_explanation TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS idx_simulation_runs_created_at
    ON simulation_runs (created_at DESC)
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS idx_simulation_runs_scenario_type
    ON simulation_runs (scenario_type)
  `;
  schemaReady = true;
}

export type SaveResult =
  | { ok: true; id: string; persisted: boolean }
  | { ok: false; error: string };

/**
 * שומר הרצת סימולציה אנונימית. אם אין חיבור, מחזיר persisted=false
 * אך עדיין ok=true כדי שה-UX לא יישבר.
 */
export async function saveSimulationRun(
  payload: SimulationRunPayload,
): Promise<SaveResult> {
  const sql = getSql();
  const id = crypto.randomUUID();

  if (!sql) {
    // אין בסיס נתונים — מצב "דמו ללא DB". לא שגיאה.
    return { ok: true, id, persisted: false };
  }

  try {
    await ensureSchema(sql);
    await sql`
      INSERT INTO simulation_runs (
        id, scenario_type, anonymous_session_id,
        biased_results, corrected_results, bias_detected, bias_explanation
      ) VALUES (
        ${id},
        ${payload.scenarioType},
        ${payload.anonymousSessionId},
        ${JSON.stringify(payload.biasedResults)},
        ${JSON.stringify(payload.correctedResults)},
        ${payload.biasDetected},
        ${payload.biasExplanation}
      )
    `;
    return { ok: true, id, persisted: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "DB error";
    return { ok: false, error: message };
  }
}

/**
 * מחזיר סטטיסטיקות מצטברות מבסיס הנתונים. עמיד לכשלים.
 */
export async function getLabStats(): Promise<LabStats> {
  const empty: LabStats = {
    totalRuns: 0,
    biasDetectedRuns: 0,
    byScenario: {},
    dbConnected: false,
  };

  const sql = getSql();
  if (!sql) return empty;

  try {
    await ensureSchema(sql);
    const totals = (await sql`
      SELECT
        COUNT(*)::int AS total,
        COUNT(*) FILTER (WHERE bias_detected)::int AS bias_detected
      FROM simulation_runs
    `) as { total: number; bias_detected: number }[];

    const byScenarioRows = (await sql`
      SELECT scenario_type, COUNT(*)::int AS count
      FROM simulation_runs
      GROUP BY scenario_type
    `) as { scenario_type: string; count: number }[];

    const byScenario: Record<string, number> = {};
    for (const row of byScenarioRows) {
      byScenario[row.scenario_type] = row.count;
    }

    return {
      totalRuns: totals[0]?.total ?? 0,
      biasDetectedRuns: totals[0]?.bias_detected ?? 0,
      byScenario,
      dbConnected: true,
    };
  } catch {
    // חיבור מוגדר אך נכשל — מחזירים מצב "לא מחובר" בלי לשבור את הדף.
    return empty;
  }
}
