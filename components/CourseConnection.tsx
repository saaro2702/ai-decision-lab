/** מקטע "איך זה קשור לקורס" — קישור אקדמי מפורש למושג מהקורס */
export default function CourseConnection() {
  return (
    <section id="course" className="scroll-mt-8">
      <div className="overflow-hidden rounded-3xl border border-brand-200 bg-gradient-to-bl from-brand-600 to-violet-600 p-8 text-white shadow-glow sm:p-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
            <span aria-hidden>🎓</span> איך זה קשור לקורס
          </span>
          <p className="mt-5 text-lg leading-relaxed text-white sm:text-xl">
            הסימולטור מדגים את המושג{" "}
            <span className="font-bold underline decoration-white/40 underline-offset-4">
              Algorithmic Biases
            </span>{" "}
            מתוך הקורס. הוא מראה כיצד מודל AI עסקי יכול לקבל החלטה שנראית מספרית
            ואובייקטיבית, אך בפועל מושפעת מנתונים היסטוריים, משתני Proxy ומשקלים לא
            מאוזנים. המטרה היא להמחיש מדוע בעולם העסקי נדרשים הסבְרִיות, בדיקות
            הוגנות ובקרה אנושית.
          </p>
        </div>
      </div>
    </section>
  );
}
