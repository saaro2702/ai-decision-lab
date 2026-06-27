import Eyebrow from "./Eyebrow";

/** מקטע "איך עובד המודל" — שקיפות הנוסחה והבהרה שאין כאן ML אמיתי */
export default function MethodSection() {
  const steps = [
    {
      num: "1",
      title: "ניקוד שקוף לפי גורמים",
      body: "כל גורם תורם נקודות עד תקרה קבועה (למשל: הכנסה עד 30, יציבות תעסוקתית עד 20, היסטוריית החזרים עד 25). הציון הסופי הוא סכום כל התרומות, בטווח 0–100.",
    },
    {
      num: "2",
      title: "סף החלטה אחיד",
      body: "ציון של 70 ומעלה מוביל להחלטה חיובית (אישור / המלצה / עדיפות גבוהה), ומתחתיו — להחלטה שלילית. אותו סף בדיוק חל על שני הפרופילים.",
    },
    {
      num: "3",
      title: "משקל המשתנה הבעייתי",
      body: "במודל המוטה משתנה ה-Proxy מקבל משקל גדול (עד כ-±20 נק׳); במודל המתוקן משקלו מצומצם (עד ±3 נק׳). שינוי משקל יחיד זה הוא לב ההדגמה.",
    },
  ];

  return (
    <section id="method" className="scroll-mt-8">
      <div className="mb-8 text-center">
        <Eyebrow className="text-center">Methodology · שיטת החישוב</Eyebrow>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink">
          איך עובד המודל?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          שקיפות מלאה: זהו מנוע חוקים, לא קופסה שחורה. כל החלטה ניתנת להסבר עד
          הנקודה האחרונה.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {steps.map((step) => (
          <article
            key={step.num}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white"
              aria-hidden
            >
              {step.num}
            </span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">
              {step.title}
            </h3>
            <p className="mt-2 leading-relaxed text-slate-600">{step.body}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
        <h3 className="flex items-center gap-2 text-lg font-bold text-amber-900">
          <span aria-hidden>🔍</span> מהו משתנה Proxy ולמה זה לא מודל אמיתי?
        </h3>
        <p className="mt-2 leading-relaxed text-amber-900/80">
          <strong>משתנה Proxy</strong> הוא משתנה תמים-למראה שמשמש תחליף סמוי
          למאפיין רגיש (למשל אזור מגורים כתחליף לרקע סוציו-אקונומי). בחרנו בכוונה
          בחוקים פשוטים ושקופים — <strong>ולא במודל Machine Learning אמיתי</strong>{" "}
          — כדי שכל החלטה תהיה ניתנת להסבר. דווקא השקיפות הזו היא שמאפשרת לאתר את
          ההטיה ולצמצם אותה.
        </p>
      </div>
    </section>
  );
}
