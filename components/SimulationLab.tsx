"use client";

import { useCallback, useRef, useState } from "react";
import { DEFAULT_SCENARIO, getScenario } from "@/lib/scenarios";
import { runSimulation } from "@/lib/biasDetection";
import { getAnonymousSessionId } from "@/lib/session";
import type { ScenarioType, SimulationResult } from "@/lib/types";
import { cn } from "@/lib/utils";
import ScenarioSelector from "./ScenarioSelector";
import ProfileCard from "./ProfileCard";
import ResultCard from "./ResultCard";
import VerdictSummary from "./VerdictSummary";
import BiasAlert from "./BiasAlert";
import BeforeAfterComparison from "./BeforeAfterComparison";
import LabStats from "./LabStats";

const ANALYZE_DELAY = 650;

export default function SimulationLab() {
  const [scenarioType, setScenarioType] =
    useState<ScenarioType>(DEFAULT_SCENARIO);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [showCorrected, setShowCorrected] = useState(false);
  const [running, setRunning] = useState(false);
  const [correcting, setCorrecting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  // טוקן שמבטיח שתוצאה מאיחור-זמן לא תידרס על תרחיש שכבר הוחלף
  const runToken = useRef(0);

  const scenario = getScenario(scenarioType);

  const persist = useCallback(async (sim: SimulationResult) => {
    try {
      const res = await fetch("/api/simulations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenarioType: sim.scenarioType,
          biasedResults: sim.biased,
          correctedResults: sim.corrected,
          biasDetected: sim.bias.detected,
          biasExplanation: sim.bias.explanation,
          anonymousSessionId: getAnonymousSessionId(),
        }),
      });
      if (res.ok) setRefreshKey((k) => k + 1);
    } catch {
      // שמירה היא "nice to have" — כשל לא שובר את החוויה
    }
  }, []);

  const handleScenarioChange = useCallback(
    (type: ScenarioType) => {
      if (type === scenarioType) return;
      runToken.current += 1;
      setScenarioType(type);
      setResult(null);
      setShowCorrected(false);
      setRunning(false);
      setCorrecting(false);
    },
    [scenarioType],
  );

  const handleRun = useCallback(() => {
    runToken.current += 1;
    const token = runToken.current;
    const capturedScenario = scenarioType;
    setRunning(true);
    setShowCorrected(false);
    setResult(null);

    window.setTimeout(() => {
      if (token !== runToken.current) return; // התרחיש הוחלף בינתיים
      const sim = runSimulation(capturedScenario);
      setResult(sim);
      setRunning(false);
      void persist(sim);
    }, ANALYZE_DELAY);
  }, [scenarioType, persist]);

  const handleCorrected = useCallback(() => {
    runToken.current += 1;
    const token = runToken.current;
    setCorrecting(true);
    window.setTimeout(() => {
      if (token !== runToken.current) return; // התרחיש הוחלף בינתיים
      setShowCorrected(true);
      setCorrecting(false);
    }, ANALYZE_DELAY);
  }, []);

  // הודעת מצב נגישה לקוראי מסך (אזור aria-live)
  const statusMessage = running
    ? "מריצים ניתוח AI, אנא המתינו"
    : correcting
      ? "מריצים את המודל המתוקן, אנא המתינו"
      : result && showCorrected
        ? "התקבלו תוצאות המודל המתוקן וההשוואה"
        : result
          ? "התקבלו תוצאות המודל הראשוני"
          : "";

  return (
    <section id="lab" className="scroll-mt-6">
      {/* אזור חי לקוראי מסך — מכריז על שלבי הסימולציה */}
      <div role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </div>

      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          המעבדה
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          בחרו תרחיש עסקי, הריצו את המודל וגלו כיצד משתנה אחד יכול להכריע החלטה.
        </p>
      </div>

      {/* בחירת תרחיש */}
      <ScenarioSelector selected={scenarioType} onSelect={handleScenarioChange} />

      {/* תיאור התרחיש */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="flex items-start gap-3">
          <span className="text-2xl" aria-hidden>
            {scenario.icon}
          </span>
          <div>
            <h3 className="font-bold text-slate-900">{scenario.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {scenario.description}
            </p>
          </div>
        </div>
        <div className="mt-3 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800 ring-1 ring-amber-100">
          <strong>משתנה ה-Proxy בתרחיש זה — {scenario.proxyName}:</strong>{" "}
          {scenario.proxyExplanation}
        </div>
      </div>

      {/* פרופילים */}
      <div className="mt-8">
        <div className="mb-3 text-center">
          <h3 className="text-xl font-bold text-slate-900">
            שני פרופילים כמעט זהים
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            ההבדל היחיד בין הפרופילים הוא במשתנה המסומן{" "}
            <span className="font-semibold text-amber-600">Proxy</span> (בצהוב).
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ProfileCard scenario={scenario} profile={scenario.profileA} />
          <ProfileCard scenario={scenario} profile={scenario.profileB} />
        </div>
      </div>

      {/* כפתור הרצה */}
      {!result && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleRun}
            disabled={running}
            aria-busy={running}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-lg font-semibold text-white shadow-lg transition-all",
              running
                ? "cursor-wait bg-brand-400"
                : "bg-brand-600 shadow-brand-600/25 hover:bg-brand-700 hover:shadow-xl",
            )}
          >
            {running ? (
              <>
                <Spinner />
                מריצים ניתוח…
              </>
            ) : (
              <>
                <span aria-hidden>▶</span>
                הריצו את המודל
              </>
            )}
          </button>
        </div>
      )}

      {/* תוצאות המודל המוטה */}
      {result && (
        <div className="mt-10 space-y-5 animate-fade-up">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-rose-100 px-3 py-1 text-sm font-bold text-rose-700">
              שלב 1
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              תוצאת המודל הראשוני
            </h3>
          </div>

          {/* סיכום במבט אחד — הרגע המכריע */}
          <VerdictSummary result={result} scenario={scenario} />

          <BiasAlert bias={result.bias} proxyName={scenario.proxyName} />

          {/* פירוק מלא של הניקוד לכל פרופיל */}
          <p className="text-sm font-medium text-slate-500">
            פירוק הניקוד — כך הורכבה כל החלטה:
          </p>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ResultCard
              result={result.biased.profileA}
              threshold={scenario.decisionThreshold}
            />
            <ResultCard
              result={result.biased.profileB}
              threshold={scenario.decisionThreshold}
            />
          </div>

          {/* כפתור מודל מתוקן */}
          {!showCorrected && (
            <div className="flex justify-center pt-2">
              <button
                onClick={handleCorrected}
                disabled={correcting}
                aria-busy={correcting}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-lg font-semibold text-white shadow-lg transition-all",
                  correcting
                    ? "cursor-wait bg-emerald-400"
                    : "bg-emerald-600 shadow-emerald-600/25 hover:bg-emerald-700 hover:shadow-xl",
                )}
              >
                {correcting ? (
                  <>
                    <Spinner />
                    מריצים מודל מתוקן…
                  </>
                ) : (
                  <>
                    <span aria-hidden>🛠️</span>
                    הפעילו מודל מתוקן
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {/* תוצאות המודל המתוקן */}
      {result && showCorrected && (
        <div className="mt-10 space-y-5 animate-fade-up">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">
              שלב 2
            </span>
            <h3 className="text-xl font-bold text-slate-900">
              תוצאת המודל לאחר תיקון
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ResultCard
              result={result.corrected.profileA}
              threshold={scenario.decisionThreshold}
              previousScore={result.biased.profileA.score}
            />
            <ResultCard
              result={result.corrected.profileB}
              threshold={scenario.decisionThreshold}
              previousScore={result.biased.profileB.score}
            />
          </div>

          <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
            במודל המתוקן הפחתנו את משקל המשתנה הבעייתי. בהחלטות עסקיות רגישות, צעד
            כזה משולב בדרך כלל גם עם בקרה אנושית ובחינה תקופתית של המשקלים.
          </p>

          <BeforeAfterComparison result={result} />
        </div>
      )}

      {/* סטטיסטיקת המעבדה */}
      <div className="mt-8">
        <LabStats refreshKey={refreshKey} />
      </div>
    </section>
  );
}

function Spinner() {
  return (
    <span
      className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white"
      aria-hidden
    />
  );
}
