// ===================================================================
// API: /api/simulations
//   POST  — שמירת הרצת סימולציה אנונימית ל-Neon
//   GET   — סטטיסטיקות מצטברות
// ===================================================================

import { NextResponse } from "next/server";
import { getLabStats, saveSimulationRun } from "@/lib/db";
import { isScenarioType } from "@/lib/scenarios";
import type { SimulationRunPayload } from "@/lib/types";

// תמיד דינמי — הסטטיסטיקות משתנות, ואין לשמור אותן ב-cache.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// מגבלות גודל — מונעות ניצול לרעה (אחסון בלתי מוגבל) של נקודת הקצה הציבורית.
const MAX_BODY_BYTES = 32 * 1024; // 32KB לכל הבקשה
const MAX_FIELD_CHARS = 8000; // לכל אובייקט תוצאות (biased / corrected)
const MAX_EXPLANATION_CHARS = 2000;

export async function GET() {
  const stats = await getLabStats();
  return NextResponse.json(stats);
}

export async function POST(request: Request) {
  // דחיית בקשות גדולות מדי עוד לפני הפענוח (לפי Content-Length).
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Payload too large" },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON" },
      { status: 400 },
    );
  }

  const data = body as Partial<SimulationRunPayload>;

  // ולידציה בסיסית
  if (!isScenarioType(data.scenarioType)) {
    return NextResponse.json(
      { ok: false, error: "Invalid scenarioType" },
      { status: 400 },
    );
  }

  // הגבלת גודל שדות התוצאות שנשמרים כ-JSONB (הגנה מפני ניפוח אחסון).
  const biasedSerialized = JSON.stringify(data.biasedResults ?? null);
  const correctedSerialized = JSON.stringify(data.correctedResults ?? null);
  if (
    biasedSerialized.length > MAX_FIELD_CHARS ||
    correctedSerialized.length > MAX_FIELD_CHARS
  ) {
    return NextResponse.json(
      { ok: false, error: "Result payload too large" },
      { status: 413 },
    );
  }

  const payload: SimulationRunPayload = {
    scenarioType: data.scenarioType,
    biasedResults: data.biasedResults ?? null,
    correctedResults: data.correctedResults ?? null,
    biasDetected: Boolean(data.biasDetected),
    biasExplanation:
      typeof data.biasExplanation === "string"
        ? data.biasExplanation.slice(0, MAX_EXPLANATION_CHARS)
        : "",
    // מזהה אנונימי בלבד — אין כאן מידע אישי
    anonymousSessionId:
      typeof data.anonymousSessionId === "string"
        ? data.anonymousSessionId.slice(0, 64)
        : "anonymous",
  };

  const result = await saveSimulationRun(payload);

  if (!result.ok) {
    // לא מפילים את ה-UX: מחזירים 200 עם persisted=false
    return NextResponse.json(
      { ok: true, persisted: false, error: result.error },
      { status: 200 },
    );
  }

  return NextResponse.json({
    ok: true,
    id: result.id,
    persisted: result.persisted,
  });
}
