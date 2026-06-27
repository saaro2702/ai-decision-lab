import type { ModelResult, Scenario, SimulationResult } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  result: SimulationResult;
  scenario: Scenario;
};

/**
 * סיכום תוצאה במבט אחד — מציג מיד לאחר ההרצה את ההחלטה והציון
 * של כל פרופיל, את הפער ביניהם ואת סיבת הפער. זהו ה"רגע המכריע".
 */
export default function VerdictSummary({ result, scenario }: Props) {
  const a = result.biased.profileA;
  const b = result.biased.profileB;
  const gap = result.biased.gap;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch">
        <VerdictCell result={a} />

        <div className="flex flex-col items-center justify-center gap-0.5 bg-slate-50 px-3 py-5 sm:px-5">
          <span className="text-lg" aria-hidden>
            ⚖️
          </span>
          <span className="font-mono text-2xl font-bold tabular-nums text-ink sm:text-3xl">
            {gap}
          </span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-wide text-slate-500">
            נק׳ פער
          </span>
        </div>

        <VerdictCell result={b} />
      </div>

      <div className="border-t border-amber-100 bg-amber-50/70 px-5 py-3 text-center text-sm leading-relaxed text-amber-800">
        <strong>סיבת הפער:</strong> משקל יתר שניתן למשתנה{" "}
        <span className="font-semibold">{scenario.proxyName}</span> (Proxy) — ולא
        הבדל אמיתי ביכולת.
      </div>
    </div>
  );
}

function VerdictCell({ result }: { result: ModelResult }) {
  const positive = result.decisionPolarity === "positive";
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 px-3 py-5 text-center sm:px-4",
        positive ? "bg-emerald-50/50" : "bg-rose-50/50",
      )}
    >
      <span className="text-xs font-bold text-slate-600 sm:text-sm">
        {result.profileName}
      </span>
      <span
        className={cn(
          "rounded-md px-3 py-1 text-xs font-bold sm:text-sm",
          positive
            ? "bg-emerald-100 text-emerald-700"
            : "bg-rose-100 text-rose-700",
        )}
      >
        {result.decisionLabel}
      </span>
      <span
        className={cn(
          "font-mono text-3xl font-bold tabular-nums sm:text-4xl",
          positive ? "text-emerald-600" : "text-rose-600",
        )}
      >
        {result.score}
      </span>
    </div>
  );
}
