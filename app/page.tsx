import Hero from "@/components/Hero";
import SimulationLab from "@/components/SimulationLab";
import MethodSection from "@/components/MethodSection";
import LearningSection from "@/components/LearningSection";
import CourseConnection from "@/components/CourseConnection";
import Disclaimer from "@/components/Disclaimer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />

      <main className="mx-auto max-w-5xl space-y-20 px-4 pb-24 sm:px-6">
        <SimulationLab />
        <MethodSection />
        <LearningSection />
        <CourseConnection />
        <Disclaimer />
      </main>

      <footer className="border-t border-slate-200 bg-white/60">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-slate-500 sm:flex-row">
          <p>
            <span className="font-semibold text-slate-700">AI Decision Lab</span>{" "}
            · מעבדת החלטות עסקיות מוטות
          </p>
          <p className="text-xs text-slate-400">
            מטלה אקדמית · יישומי AI בעולם העסקי · נתונים פיקטיביים בלבד
          </p>
        </div>
      </footer>
    </div>
  );
}
