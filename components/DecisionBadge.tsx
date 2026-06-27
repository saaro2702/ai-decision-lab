import type { DecisionPolarity } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  polarity: DecisionPolarity;
  size?: "sm" | "md";
};

/** תג החלטה צבעוני (חיובי = ירוק, שלילי = אדום) */
export default function DecisionBadge({ label, polarity, size = "md" }: Props) {
  const positive = polarity === "positive";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold ring-1",
        size === "md" ? "px-3.5 py-1.5 text-sm" : "px-2.5 py-1 text-xs",
        positive
          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
          : "bg-rose-50 text-rose-700 ring-rose-200",
      )}
    >
      <span
        className={cn(
          "h-2 w-2 rounded-full",
          positive ? "bg-emerald-500" : "bg-rose-500",
        )}
        aria-hidden
      />
      {label}
    </span>
  );
}
