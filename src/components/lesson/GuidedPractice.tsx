import { useState } from "react";
import { CheckCircle2, Circle, Dumbbell } from "lucide-react";
import type { PracticeStep } from "@/types";
import { CopyButton } from "./CopyButton";

export function GuidedPractice({
  title,
  goal,
  steps,
  locale,
}: {
  title?: string;
  goal?: string;
  steps: PracticeStep[];
  locale: "es" | "en";
}) {
  const [done, setDone] = useState<boolean[]>(() => steps.map(() => false));
  const count = done.filter(Boolean).length;
  const percent = steps.length ? Math.round((count / steps.length) * 100) : 0;

  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-800 dark:bg-emerald-950/20">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
          <Dumbbell className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
            {locale === "es" ? "Práctica guiada" : "Guided practice"}
          </p>
          {title && <h3 className="font-semibold text-zinc-900 dark:text-white">{title}</h3>}
          {goal && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{goal}</p>}
        </div>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-emerald-100 dark:bg-emerald-900/40">
        <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${percent}%` }} />
      </div>

      <ol className="mt-4 space-y-3">
        {steps.map((step, index) => (
          <li
            key={index}
            className={`rounded-lg border p-3 transition-colors ${
              done[index]
                ? "border-emerald-300 bg-white/60 dark:border-emerald-700 dark:bg-zinc-900/40"
                : "border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900"
            }`}
          >
            <button
              type="button"
              onClick={() => setDone((current) => current.map((value, i) => (i === index ? !value : value)))}
              className="flex w-full items-start gap-2 text-left"
            >
              {done[index] ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-zinc-400" />
              )}
              <span className={`text-sm font-medium ${done[index] ? "text-zinc-500 line-through" : "text-zinc-900 dark:text-white"}`}>
                {index + 1}. {step.instruction}
              </span>
            </button>
            {step.command && (
              <div className="mt-2 flex items-center justify-between gap-2 rounded bg-zinc-950 px-3 py-1.5">
                <code className="min-w-0 break-all font-mono text-sm text-green-300">$ {step.command}</code>
                <CopyButton text={step.command} />
              </div>
            )}
            <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
              <span className="font-semibold">{locale === "es" ? "Resultado esperado: " : "Expected result: "}</span>
              {step.expected}
            </p>
          </li>
        ))}
      </ol>

      {count === steps.length && steps.length > 0 && (
        <p className="mt-3 rounded-lg bg-emerald-600 px-3 py-2 text-center text-sm font-semibold text-white">
          {locale === "es" ? "¡Práctica completada! Ya lo hiciste con tus manos." : "Practice complete! You did it hands-on."}
        </p>
      )}
    </div>
  );
}
