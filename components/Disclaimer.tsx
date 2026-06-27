/** הבהרה משפטית/אקדמית */
export default function Disclaimer() {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex items-start gap-3">
        <span className="text-lg" aria-hidden>
          ℹ️
        </span>
        <p className="text-sm leading-relaxed text-slate-500">
          <strong className="text-slate-700">הבהרה:</strong> הדגמה זו מיועדת
          ללמידה בלבד. כל הנתונים פיקטיביים, הניקוד מדומה ומחושב מחוקים שקופים
          (אין כאן מודל Machine Learning אמיתי), ואין להשתמש בה לקבלת החלטות
          אמיתיות בתחומי אשראי, גיוס, ביטוח או שירות. הפרויקט נבנה כמטלה אקדמית
          לקורס &quot;יישומי AI בעולם העסקי&quot;.
        </p>
      </div>
    </aside>
  );
}
