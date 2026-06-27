import Eyebrow from "./Eyebrow";

/** מקטע פתיחה (Hero) — בסגנון אקדמי, מיושר לימין */
export default function Hero() {
  return (
    <header id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <Eyebrow>Algorithmic Bias · Interactive Lab</Eyebrow>

          <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-[3.25rem]">
            האם AI תמיד מקבל{" "}
            <span className="text-brand-600">החלטות הוגנות?</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
            מעבדת החלטות אינטראקטיבית שמדגימה כיצד מודל AI עסקי עלול לקבל החלטות
            שונות לשני פרופילים כמעט זהים — בגלל משתנה אחד שקיבל משקל יתר. הריצו
            את המודל, גלו את ההטיה, והפעילו מודל מתוקן.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#lab"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 font-semibold text-white transition-colors hover:bg-ink-soft"
            >
              התחילו סימולציה
              <span aria-hidden>↓</span>
            </a>
            <a
              href="#method"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 font-semibold text-ink transition-colors hover:border-ink"
            >
              קראו את המתודולוגיה
            </a>
          </div>

          <p className="mt-8 font-mono text-xs tracking-wide text-slate-400">
            סימולציה לימודית · נתונים פיקטיביים בלבד · ללא מודל ML אמיתי
          </p>
        </div>
      </div>
    </header>
  );
}
