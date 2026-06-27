"use client";

import { useEffect, useState } from "react";
import type { LabStats as LabStatsType } from "@/lib/types";

type Props = {
  /** משתנה ערך כדי לאלץ רענון לאחר שמירת הרצה חדשה */
  refreshKey: number;
};

/** מציג סטטיסטיקות מצטברות מבסיס הנתונים (Neon) */
export default function LabStats({ refreshKey }: Props) {
  const [stats, setStats] = useState<LabStatsType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/simulations", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setStats(data as LabStatsType);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [refreshKey]);

  const biasRate =
    stats && stats.totalRuns > 0
      ? Math.round((stats.biasDetectedRuns / stats.totalRuns) * 100)
      : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/70 p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-600">
          סטטיסטיקת המעבדה
        </h3>
        <span
          className={
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium " +
            (stats?.dbConnected
              ? "bg-emerald-50 text-emerald-700"
              : "bg-slate-100 text-slate-500")
          }
        >
          <span
            aria-hidden
            className={
              "h-1.5 w-1.5 rounded-full " +
              (stats?.dbConnected ? "bg-emerald-500" : "bg-slate-400")
            }
          />
          {stats?.dbConnected ? "Neon מחובר" : "מצב דמו"}
        </span>
      </div>

      {stats?.dbConnected ? (
        <dl className="mt-3 grid grid-cols-3 gap-3">
          <Stat label="הרצות סך הכל" value={loading ? "…" : stats.totalRuns} />
          <Stat
            label="זוהתה הטיה"
            value={loading ? "…" : stats.biasDetectedRuns}
          />
          <Stat label="אחוז הטיה" value={loading ? "…" : `${biasRate}%`} />
        </dl>
      ) : (
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          בסיס הנתונים אינו מחובר כעת, לכן ההרצות אינן נשמרות. האפליקציה עובדת
          במלואה — חברו <code className="text-slate-700">DATABASE_URL</code> כדי
          לשמור הרצות אנונימיות ל-Neon.
        </p>
      )}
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
