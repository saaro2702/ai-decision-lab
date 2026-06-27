import type { SimulationResult } from "@/lib/types";
import { cn, toPercent } from "@/lib/utils";

type Props = {
  result: SimulationResult;
};

/** השוואת "לפני ואחרי" — כמה צומצם פער ההטיה */
export default function BeforeAfterComparison({ result }: Props) {
  const { bias } = result;
  const maxGap = Math.max(bias.biasedGap, 1);
  const biasedWidth = toPercent(bias.biasedGap, 0, maxGap);
  const correctedWidth = toPercent(bias.correctedGap, 0, maxGap);

  return (
    <div className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        {/* מחוון שיפור ההוגנות */}
        <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-bl from-brand-600 to-violet-600 p-6 text-center text-white md:w-56">
          <span className="text-sm font-medium text-brand-100">
            צמצום פער ההטיה
          </span>
          <span className="mt-1 text-5xl font-extrabold tabular-nums">
            {bias.gapReductionPercent}%
          </span>
          <span className="mt-1 text-xs text-brand-100">
            לאחר הפעלת המודל המתוקן
          </span>
        </div>

        {/* פסי השוואה */}
        <div className="flex-1 space-y-5">
          <GapRow
            title="המודל הראשוני (מוטה)"
            gap={bias.biasedGap}
            width={biasedWidth}
            tone="bad"
            decisionsAligned={!bias.differentDecisionInBiased}
          />
          <GapRow
            title="המודל המתוקן"
            gap={bias.correctedGap}
            width={correctedWidth}
            tone="good"
            decisionsAligned={bias.decisionsAlignedAfterCorrection}
          />
          <p className="text-sm leading-relaxed text-slate-500">
            הפער בין שני פרופילים כמעט זהים ירד מ-
            <strong className="text-slate-700"> {bias.biasedGap} נק׳ </strong>
            ל-
            <strong className="text-slate-700"> {bias.correctedGap} נק׳</strong>.
            זו ההדגמה המרכזית: שינוי משקלים ובקרה אנושית מצמצמים את ההטיה.
          </p>
        </div>
      </div>
    </div>
  );
}

function GapRow({
  title,
  gap,
  width,
  tone,
  decisionsAligned,
}: {
  title: string;
  gap: number;
  width: number;
  tone: "good" | "bad";
  decisionsAligned: boolean;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-600">{title}</span>
        <span className="flex items-center gap-2 text-sm">
          <span
            className={cn(
              "rounded-md px-2 py-0.5 text-xs font-semibold",
              decisionsAligned
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700",
            )}
          >
            {decisionsAligned ? "החלטה זהה" : "החלטות שונות"}
          </span>
          <span className="font-bold tabular-nums text-slate-700">
            פער {gap}
          </span>
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className={cn(
            "h-full origin-right rounded-full animate-bar-grow",
            tone === "bad"
              ? "bg-gradient-to-l from-rose-400 to-rose-600"
              : "bg-gradient-to-l from-emerald-400 to-emerald-600",
          )}
          style={{ width: `${Math.max(width, 4)}%` }}
        />
      </div>
    </div>
  );
}
