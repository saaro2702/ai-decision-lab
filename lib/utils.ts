// ===================================================================
// Shared UI utilities
// ===================================================================

/** מאחד class names ומסנן ערכים ריקים */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** ממפה ערך בטווח [min, max] לאחוז 0-100 (לפסי ניקוד) */
export function toPercent(value: number, min: number, max: number): number {
  if (max === min) return 0;
  const ratio = (value - min) / (max - min);
  return Math.max(0, Math.min(100, Math.round(ratio * 100)));
}

/** מעצב מספר עם הפרדת אלפים בעברית */
export function formatNumber(value: number): string {
  return value.toLocaleString("he-IL");
}
