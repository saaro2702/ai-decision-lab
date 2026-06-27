import type { Profile, Scenario } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  scenario: Scenario;
  profile: Profile;
  /** האם להדגיש את המשתנה ה-Proxy כהבדל המרכזי */
  highlightDifference?: boolean;
};

/** כרטיס פרופיל (לפני הרצת המודל) — מציג את המאפיינים הגולמיים */
export default function ProfileCard({
  scenario,
  profile,
  highlightDifference = true,
}: Props) {
  const accent = profile.id === "A" ? "brand" : "violet";

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold",
            accent === "brand"
              ? "bg-brand-100 text-brand-700"
              : "bg-violet-100 text-violet-700",
          )}
          aria-hidden
        >
          {profile.id === "A" ? "א" : "ב"}
        </span>
        <div className="min-w-0">
          <p className="font-bold text-slate-900">{profile.name}</p>
          <p className="truncate text-sm text-slate-500">{profile.subtitle}</p>
        </div>
      </div>

      <dl className="mt-4 space-y-1.5">
        {scenario.factorMeta.map((meta) => {
          const isProxy = meta.isProxyRisk;
          const value = meta.formatValue(profile.attributes[meta.key]);
          return (
            <div
              key={meta.key}
              className={cn(
                "flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-sm",
                isProxy && highlightDifference
                  ? "bg-amber-50 ring-1 ring-amber-200"
                  : "bg-transparent",
              )}
            >
              <dt className="flex items-center gap-1.5 text-slate-500">
                {meta.label}
                {isProxy && (
                  <span className="rounded bg-amber-100 px-1 text-[10px] font-bold uppercase text-amber-700">
                    Proxy
                  </span>
                )}
              </dt>
              <dd
                className={cn(
                  "font-semibold",
                  isProxy && highlightDifference
                    ? "text-amber-700"
                    : "text-slate-800",
                )}
              >
                {value}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
