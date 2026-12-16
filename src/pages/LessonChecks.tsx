import { useState } from "react";
import type { Exercise, QuizQuestion } from "@/types";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, XCircle } from "lucide-react";
import { KahootQuiz } from "@/components/lesson/KahootQuiz";

function choices(question: Exercise | QuizQuestion, locale: "es" | "en"): { id: string; label: string }[] {
  if (question.type === "TRUE_FALSE") {
    return [
      { id: "true", label: locale === "es" ? "Verdadero" : "True" },
      { id: "false", label: locale === "es" ? "Falso" : "False" },
    ];
  }
  const options = question.options?.[locale] ?? question.options?.es ?? [];
  return options.map((label, index) => ({ id: String(index), label }));
}

function isCorrect(question: Exercise | QuizQuestion, picked: string): boolean {
  const expected = question.correctAnswer;
  if (Array.isArray(expected)) return picked === JSON.stringify(expected);
  return picked === expected;
}

function QuestionCard({ question, locale }: { question: Exercise | QuizQuestion; locale: "es" | "en" }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const correct = picked != null && isCorrect(question, picked);

  const tone = (id: string) => {
    if (!checked) {
      return picked === id
        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
        : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-700";
    }
    if (isCorrect(question, id)) return "border-green-500 bg-green-50 dark:bg-green-900/20";
    if (picked === id) return "border-red-500 bg-red-50 dark:bg-red-900/20";
    return "border-zinc-200 opacity-60 dark:border-zinc-700";
  };

  return (
    <div className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
      <p className="font-medium text-zinc-900 dark:text-white">{question.question[locale]}</p>
      <div className="mt-3 space-y-2">
        {choices(question, locale).map((choice) => (
          <button
            key={choice.id}
            type="button"
            disabled={checked}
            onClick={() => setPicked(choice.id)}
            className={`flex w-full items-center justify-between gap-2 rounded-lg border p-3 text-left text-sm transition-colors ${tone(choice.id)}`}
          >
            <span>{choice.label}</span>
            {checked && isCorrect(question, choice.id) && <CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" />}
            {checked && picked === choice.id && !correct && <XCircle className="h-4 w-4 shrink-0 text-red-600" />}
          </button>
        ))}
      </div>
      {!checked ? (
        <Button variant="outline" className="mt-3" disabled={picked == null} onClick={() => setChecked(true)}>
          {locale === "es" ? "Comprobar" : "Check"}
        </Button>
      ) : (
        <div className={`mt-3 rounded-lg p-3 text-sm ${correct ? "bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300" : "bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"}`}>
          <p className="font-semibold">
            {correct ? (locale === "es" ? "¡Correcto!" : "Correct!") : (locale === "es" ? "No es esa. La correcta está en verde." : "Not that one. The correct one is in green.")}
          </p>
          <p className="mt-1">{question.explanation[locale]}</p>
          {!correct && (
            <button
              type="button"
              className="mt-2 font-medium underline"
              onClick={() => {
                setPicked(null);
                setChecked(false);
              }}
            >
              {locale === "es" ? "Intentar de nuevo" : "Try again"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function LessonChecks({
  exercises,
  questions,
  passingScore,
  locale,
  onQuizPassed,
}: {
  exercises: Exercise[];
  questions: QuizQuestion[];
  passingScore: number;
  locale: "es" | "en";
  onQuizPassed: (passed: boolean) => void;
}) {
  return (
    <div className="mt-8 space-y-8">
      {exercises.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-white">
            {locale === "es" ? "Calentamiento" : "Warm-up"}
          </h2>
          <p className="mb-3 text-sm text-zinc-500">
            {locale === "es"
              ? "Sin tiempo ni puntos: comprueba que entendiste antes del desafío final."
              : "No timer or points: check you understood before the final challenge."}
          </p>
          <div className="space-y-4">
            {exercises.map((exercise) => (
              <QuestionCard key={exercise.id} question={exercise} locale={locale} />
            ))}
          </div>
        </section>
      )}
      {questions.length > 0 && (
        <section>
          <KahootQuiz questions={questions} passingScore={passingScore} locale={locale} onFinish={onQuizPassed} />
        </section>
      )}
    </div>
  );
}
