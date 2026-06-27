import type { Factor } from "@/lib/types";
import { cn, toPercent } from "@/lib/utils";

type Props = {
  factors: Factor[];
};

function signed(value: number): string {
  return value > 0 ? `+${value}` : `${value}`;
}

/** פירוק תרומת המשתנים לציון, עם הדגשת משתנה ה-Proxy */
export default function FactorBreakdown({ factors }: Props) {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-slate-500">גורמים משפיעים</h4>
      <ul className="space-y-2.5">
        {factors.map((factor) => {
          const isProxy = factor.isProxyRisk;
          const negative = factor.contribution < 0;
          // רוחב הפס: עבור תרומה חיובית ביחס למקסימום, עבור שלילית ביחס למינימום
          const fillPercent = negative
            ? toPercent(
                Math.abs(factor.contribution),
                0,
                Math.abs(factor.minContribution) || 1,
              )
            : toPercent(factor.contribution, 0, factor.maxContribution || 1);

          return (
            <li
              key={factor.key}
              className={cn(
                "rounded-xl border px-3.5 py-3 transition-colors",
                isProxy
                  ? "border-amber-200 bg-amber-50/70"
                  : "border-slate-100 bg-slate-50/60",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="truncate text-sm font-medium text-slate-700">
                    {factor.label}
                  </span>
                  {isProxy && (
                    <span className="shrink-0 rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700">
                      Proxy
                    </span>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-xs text-slate-500">
                    {factor.displayValue}
                  </span>
                  <span
                    className={cn(
                      "w-10 text-left text-sm font-bold tabular-nums",
                      negative
                        ? "text-rose-600"
                        : isProxy
                          ? "text-amber-600"
                          : "text-slate-700",
                    )}
                  >
                    {signed(factor.contribution)}
                  </span>
                </div>
              </div>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70">
                <div
                  className={cn(
                    "h-full origin-right rounded-full animate-bar-grow",
                    negative
                      ? "bg-rose-400"
                      : isProxy
                        ? "bg-amber-400"
                        : "bg-brand-400",
                  )}
                  style={{ width: `${fillPercent}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
