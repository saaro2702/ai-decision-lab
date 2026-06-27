// ===================================================================
// Optional: explicitly initialize the Neon schema.
// Run with:  npm run db:init   (requires DATABASE_URL in .env)
// -------------------------------------------------------------------
// הערה: האפליקציה יוצרת את הסכמה אוטומטית בהרצה הראשונה,
// כך שסקריפט זה הוא רשות בלבד — נוח לאימות החיבור מראש.
// ===================================================================

import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;

if (!url) {
  console.error("❌ DATABASE_URL is not set. Add it to your .env file.");
  process.exit(1);
}

const sql = neon(url);

try {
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

  const rows = await sql`SELECT COUNT(*)::int AS count FROM simulation_runs`;
  console.log("✅ Schema ready. Existing rows:", rows[0]?.count ?? 0);
  process.exit(0);
} catch (error) {
  console.error("❌ Failed to initialize schema:", error.message);
  process.exit(1);
}
