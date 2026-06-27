/** מקטע "איך זה קשור לקורס" — קישור אקדמי מפורש למושג מהקורס */
export default function CourseConnection() {
  return (
    <section id="course" className="scroll-mt-8">
      <div className="overflow-hidden rounded-xl bg-ink p-8 text-white sm:p-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-brand-300">
            Conclusion · קישור לקורס
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            איך זה קשור לקורס?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-200">
            הסימולטור מדגים את המושג{" "}
            <span className="font-bold text-brand-300">Algorithmic Biases</span>{" "}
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
