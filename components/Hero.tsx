/** מקטע פתיחה (Hero) */
export default function Hero() {
  return (
    <header className="relative overflow-hidden">
      {/* רקע דקורטיבי */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
      >
        <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute -top-12 left-1/4 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />
      </div>

      <div className="mx-auto max-w-3xl px-6 pb-10 pt-16 text-center sm:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm backdrop-blur">
          <span className="h-2 w-2 animate-pulse-soft rounded-full bg-brand-500" />
          מעבדת החלטות אינטראקטיבית · הטיות אלגוריתמיות
        </span>

        <h1 className="mt-6 text-balance text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
          האם AI תמיד מקבל
          <br />
          <span className="bg-gradient-to-l from-brand-600 to-violet-600 bg-clip-text text-transparent">
            החלטות הוגנות?
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600">
          מעבדת החלטות אינטראקטיבית שמדגימה כיצד מודל AI עסקי עלול לקבל החלטות
          שונות לשני פרופילים כמעט זהים — בגלל משתנה אחד שקיבל משקל יתר. הריצו את
          המודל, גלו את ההטיה, והפעילו מודל מתוקן.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#lab"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30"
          >
            התחילו סימולציה
            <span aria-hidden>↓</span>
          </a>
          <a
            href="#learn"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            מה זו הטיה אלגוריתמית?
          </a>
        </div>

        <p className="mt-6 text-xs text-slate-400">
          סימולציה לימודית · נתונים פיקטיביים בלבד · ללא מודל ML אמיתי
        </p>
      </div>
    </header>
  );
}
