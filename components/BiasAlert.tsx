import type { BiasAnalysis } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  bias: BiasAnalysis;
  proxyName: string;
};

/** התראת חשש להטיה אלגוריתמית */
export default function BiasAlert({ bias, proxyName }: Props) {
  const detected = bias.detected;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "animate-scale-in rounded-2xl border p-5 shadow-card",
        detected
          ? "border-amber-300 bg-gradient-to-bl from-amber-50 to-orange-50"
          : "border-emerald-200 bg-emerald-50",
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl",
            detected ? "bg-amber-100" : "bg-emerald-100",
          )}
          aria-hidden
        >
          {detected ? "⚠️" : "✓"}
        </span>
        <div className="min-w-0 flex-1">
          <h3
            className={cn(
              "text-lg font-bold",
              detected ? "text-amber-900" : "text-emerald-900",
            )}
          >
            {bias.headline}
          </h3>
          <p
            className={cn(
              "mt-1.5 text-sm leading-relaxed",
              detected ? "text-amber-800" : "text-emerald-800",
            )}
          >
            {bias.explanation}
          </p>

          {detected && (
            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <Metric
                label="פער במודל המוטה"
                value={`${bias.biasedGap} נק׳`}
                tone="bad"
              />
              <Metric
                label={`השפעת ${proxyName}`}
                value={`${bias.proxyPenaltyPoints} נק׳`}
                tone="bad"
              />
              <Metric
                label="פער לאחר תיקון"
                value={`${bias.correctedGap} נק׳`}
                tone="good"
              />
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "good" | "bad";
}) {
  return (
    <div className="rounded-xl bg-white/70 px-3 py-2.5 ring-1 ring-black/5">
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd
        className={cn(
          "mt-0.5 text-lg font-bold tabular-nums",
          tone === "bad" ? "text-rose-600" : "text-emerald-600",
        )}
      >
        {value}
      </dd>
    </div>
  );
}
