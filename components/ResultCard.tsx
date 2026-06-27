import type { ModelResult } from "@/lib/types";
import { cn } from "@/lib/utils";
import DecisionBadge from "./DecisionBadge";
import ScoreBar from "./ScoreBar";
import FactorBreakdown from "./FactorBreakdown";

type Props = {
  result: ModelResult;
  threshold: number;
  /** ציון קודם (במודל המתוקן) — להצגת שינוי */
  previousScore?: number;
};

/** כרטיס תוצאה מלא: החלטה, ציון, פירוק גורמים והסבר */
export default function ResultCard({ result, threshold, previousScore }: Props) {
  const accent = result.profileId === "A" ? "brand" : "violet";
  const delta =
    previousScore !== undefined ? result.score - previousScore : undefined;

  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg text-base font-bold",
              accent === "brand"
                ? "bg-brand-100 text-brand-700"
                : "bg-violet-100 text-violet-700",
            )}
            aria-hidden
          >
            {result.profileId === "A" ? "א" : "ב"}
          </span>
          <p className="font-bold text-slate-900">{result.profileName}</p>
        </div>
        <DecisionBadge
          label={result.decisionLabel}
          polarity={result.decisionPolarity}
        />
      </div>

      <div className="flex items-end gap-3">
        <div className="flex-1">
          <ScoreBar
            score={result.score}
            threshold={threshold}
            polarity={result.decisionPolarity}
          />
        </div>
      </div>

      {delta !== undefined && delta !== 0 && (
        <div
          className={cn(
            "inline-flex w-fit items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold",
            delta > 0
              ? "bg-emerald-50 text-emerald-700"
              : "bg-slate-100 text-slate-600",
          )}
        >
          {delta > 0 ? "▲" : "▼"} שינוי מהמודל הראשוני: {delta > 0 ? "+" : ""}
          {delta} נק׳
        </div>
      )}

      <FactorBreakdown factors={result.factors} />

      <p className="mt-auto rounded-xl bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-600">
        {result.explanation}
      </p>
    </div>
  );
}
