import TopNav from "@/components/TopNav";
import Hero from "@/components/Hero";
import SimulationLab from "@/components/SimulationLab";
import MethodSection from "@/components/MethodSection";
import LearningSection from "@/components/LearningSection";
import CourseConnection from "@/components/CourseConnection";
import Disclaimer from "@/components/Disclaimer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <TopNav />
      <Hero />

      <main className="mx-auto max-w-5xl space-y-20 px-4 py-20 sm:px-6">
        <SimulationLab />
        <MethodSection />
        <LearningSection />
        <CourseConnection />
        <Disclaimer />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md bg-ink text-sm text-white"
                aria-hidden
              >
                ⚖
              </span>
              <span className="font-bold tracking-tight text-ink">
                AI Decision Lab
              </span>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Educational Project · יישומי AI בעולם העסקי · © 2026
            </p>
          </div>
          <p className="mt-4 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-400">
            מטלה אקדמית להמחשת המושג Algorithmic Biases. כל הנתונים פיקטיביים,
            הניקוד מדומה, ואין להשתמש בהדגמה לקבלת החלטות אמיתיות.
          </p>
        </div>
      </footer>
    </div>
  );
}
