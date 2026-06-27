import type { DecisionPolarity } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  score: number;
  threshold: number;
  polarity: DecisionPolarity;
};

/** פס ניקוד 0-100 עם סמן סף החלטה */
export default function ScoreBar({ score, threshold, polarity }: Props) {
  const positive = polarity === "positive";
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-slate-500">ציון סופי</span>
        <span
          className={cn(
            "font-mono text-2xl font-bold tabular-nums",
            positive ? "text-emerald-600" : "text-rose-600",
          )}
        >
          {score}
          <span className="text-base font-medium text-slate-500">/100</span>
        </span>
      </div>

      <div
        className="relative h-3 w-full overflow-hidden rounded-full bg-slate-100"
        role="meter"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="ציון סופי"
        aria-valuetext={`${score} מתוך 100. סף החלטה ${threshold}. הציון ${
          score >= threshold ? "מעל הסף" : "מתחת לסף"
        }.`}
      >
        <div
          className={cn(
            "h-full origin-right rounded-full animate-bar-grow",
            positive
              ? "bg-gradient-to-l from-emerald-400 to-emerald-600"
              : "bg-gradient-to-l from-rose-400 to-rose-600",
          )}
          style={{ width: `${score}%` }}
        />
        {/* סמן סף ההחלטה */}
        <div
          className="absolute top-1/2 h-5 w-0.5 -translate-y-1/2 bg-slate-400"
          style={{ right: `${threshold}%` }}
          aria-hidden
        />
      </div>

      <div className="flex justify-between text-xs text-slate-500">
        <span>0</span>
        <span className="font-medium text-slate-600">
          סף החלטה: {threshold}
        </span>
        <span>100</span>
      </div>
    </div>
  );
}
