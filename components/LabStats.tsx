"use client";

import { useEffect, useState } from "react";
import type { LabStats as LabStatsType } from "@/lib/types";

type Props = {
  /** משתנה ערך כדי לאלץ רענון לאחר שמירת הרצה חדשה */
  refreshKey: number;
};

/**
 * מציג סטטיסטיקות מצטברות מבסיס הנתונים (Neon).
 * מוצג רק כאשר בסיס הנתונים מחובר — במצב דמו הרכיב אינו מוצג כלל,
 * כדי לא להציג מידע תפעולי למשתמש.
 */
export default function LabStats({ refreshKey }: Props) {
  const [stats, setStats] = useState<LabStatsType | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/simulations", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setStats(data as LabStatsType);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [refreshKey]);

  // אין פאנל ללא חיבור פעיל לבסיס הנתונים.
  if (!stats || !stats.dbConnected) return null;

  const biasRate =
    stats.totalRuns > 0
      ? Math.round((stats.biasDetectedRuns / stats.totalRuns) * 100)
      : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-600">
          סטטיסטיקת המעבדה
        </h3>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          מחובר
        </span>
      </div>

      <dl className="mt-3 grid grid-cols-3 gap-3">
        <Stat label="הרצות סך הכל" value={stats.totalRuns} />
        <Stat label="זוהתה הטיה" value={stats.biasDetectedRuns} />
        <Stat label="אחוז הטיה" value={`${biasRate}%`} />
      </dl>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl bg-slate-50 px-3 py-2 text-center">
      <dd className="text-xl font-bold tabular-nums text-brand-700">{value}</dd>
      <dt className="mt-0.5 text-xs text-slate-500">{label}</dt>
    </div>
  );
}
