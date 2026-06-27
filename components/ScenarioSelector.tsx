"use client";

import { useRef, type KeyboardEvent } from "react";
import { SCENARIOS, SCENARIO_ORDER } from "@/lib/scenarios";
import type { ScenarioType } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  selected: ScenarioType;
  onSelect: (type: ScenarioType) => void;
};

/**
 * בורר תרחיש עסקי — מיושם כ-radiogroup נגיש עם roving tabindex
 * וניווט בחיצים (מותאם RTL: שמאל = הבא, ימין = הקודם).
 */
export default function ScenarioSelector({ selected, onSelect }: Props) {
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const focusAndSelect = (index: number) => {
    const count = SCENARIO_ORDER.length;
    const next = ((index % count) + count) % count;
    onSelect(SCENARIO_ORDER[next]);
    buttonsRef.current[next]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowLeft":
      case "ArrowDown":
        event.preventDefault();
        focusAndSelect(index + 1);
        break;
      case "ArrowRight":
      case "ArrowUp":
        event.preventDefault();
        focusAndSelect(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusAndSelect(0);
        break;
      case "End":
        event.preventDefault();
        focusAndSelect(SCENARIO_ORDER.length - 1);
        break;
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="בחירת תרחיש עסקי"
      className="grid grid-cols-1 gap-3 sm:grid-cols-3"
    >
      {SCENARIO_ORDER.map((type, index) => {
        const scenario = SCENARIOS[type];
        const active = type === selected;
        return (
          <button
            key={type}
            ref={(el) => {
              buttonsRef.current[index] = el;
            }}
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onSelect(type)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              "group flex items-center gap-3 rounded-2xl border p-4 text-right transition-all duration-200",
              active
                ? "border-brand-500 bg-white shadow-glow ring-1 ring-brand-500"
                : "border-slate-200 bg-white/70 hover:border-brand-300 hover:bg-white hover:shadow-card",
            )}
          >
            <span
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl transition-colors",
                active
                  ? "bg-brand-100"
                  : "bg-slate-100 group-hover:bg-brand-50",
              )}
              aria-hidden
            >
              {scenario.icon}
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  "block font-bold",
                  active ? "text-brand-700" : "text-slate-800",
                )}
              >
                {scenario.shortTitle}
              </span>
              <span className="block truncate text-xs text-slate-500">
                Proxy: {scenario.proxyName}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
