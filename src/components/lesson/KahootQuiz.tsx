import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Flame, RotateCcw, Timer, Trophy, XCircle, Zap } from "lucide-react";
import type { QuizQuestion } from "@/types";

const SECONDS = 20;

const tiles = [
  { shape: "▲", bg: "bg-red-500 hover:bg-red-600" },
  { shape: "◆", bg: "bg-blue-500 hover:bg-blue-600" },
  { shape: "●", bg: "bg-amber-500 hover:bg-amber-600" },
  { shape: "■", bg: "bg-green-600 hover:bg-green-700" },
];

function choicesFor(question: QuizQuestion, locale: "es" | "en"): { id: string; label: string }[] {
  if (question.type === "TRUE_FALSE") {
    return [
      { id: "true", label: locale === "es" ? "Verdadero" : "True" },
      { id: "false", label: locale === "es" ? "Falso" : "False" },
    ];
  }
  const options = question.options?.[locale] ?? question.options?.es ?? [];
  return options.map((label, index) => ({ id: String(index), label }));
}

function isRight(question: QuizQuestion, picked: string | null): boolean {
  if (picked == null) return false;
  if (Array.isArray(question.correctAnswer)) return false;
  return picked === question.correctAnswer;
}

export function pointsFor(correct: boolean, secondsLeft: number, streak: number): number {
  if (!correct) return 0;
  const speed = Math.round(500 * (secondsLeft / SECONDS));
  const streakBonus = Math.min(streak, 5) * 100;
  return 500 + speed + streakBonus;
}

type Phase = "intro" | "question" | "reveal" | "done";

interface Answer {
  correct: boolean;
  points: number;
}

export function KahootQuiz({
  questions,
  passingScore,
  locale,
  onFinish,
}: {
  questions: QuizQuestion[];
  passingScore: number;
  locale: "es" | "en";
  onFinish: (passed: boolean) => void;
}) {
  const playable = questions.filter((question) => !Array.isArray(question.correctAnswer));
  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const [picked, setPicked] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [streak, setStreak] = useState(0);
  const deadline = useRef(0);

  const question = playable[index];
  const es = locale === "es";

  const reveal = useCallback(
    (choice: string | null) => {
      if (!question) return;
      const secondsLeft = Math.max(0, (deadline.current - Date.now()) / 1000);
      const correct = isRight(question, choice);
      const nextStreak = correct ? streak + 1 : 0;
      setPicked(choice);
      setStreak(nextStreak);
      setAnswers((current) => [...current, { correct, points: pointsFor(correct, secondsLeft, streak) }]);
      setPhase("reveal");
    },
    [question, streak],
  );

  useEffect(() => {
    if (phase !== "question") return;
    deadline.current = Date.now() + SECONDS * 1000;
    setLeft(SECONDS);
    const timer = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setLeft(remaining);
    }, 200);
    return () => clearInterval(timer);
  }, [phase, index]);

  useEffect(() => {
    if (phase === "question" && left === 0 && Date.now() >= deadline.current) reveal(null);
  }, [left, phase, reveal]);

  const start = () => {
    setIndex(0);
    setAnswers([]);
    setStreak(0);
    setPicked(null);
    setLeft(SECONDS);
    deadline.current = Date.now() + SECONDS * 1000;
    setPhase(playable.length ? "question" : "done");
  };

  const next = () => {
    if (index + 1 >= playable.length) {
      const correctCount = answers.filter((answer) => answer.correct).length;
      const percent = Math.round((correctCount / playable.length) * 100);
      setPhase("done");
      onFinish(percent >= passingScore);
      return;
    }
    setIndex((value) => value + 1);
    setPicked(null);
    setLeft(SECONDS);
    deadline.current = Date.now() + SECONDS * 1000;
    setPhase("question");
  };

  const total = answers.reduce((sum, answer) => sum + answer.points, 0);
  const correctCount = answers.filter((answer) => answer.correct).length;

  if (playable.length === 0) return null;

  if (phase === "intro") {
    return (
      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 p-6 text-center text-white shadow-lg">
        <p className="text-5xl">🎮</p>
        <h2 className="mt-2 text-2xl font-extrabold">{es ? "¡Desafío final!" : "Final challenge!"}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-purple-100">
          {es
            ? `${playable.length} preguntas, ${SECONDS} segundos cada una. Responde rápido para ganar más puntos y encadena aciertos para sumar racha. Necesitas ${passingScore}% de aciertos para completar la lección.`
            : `${playable.length} questions, ${SECONDS} seconds each. Answer fast for more points and chain correct answers for a streak. You need ${passingScore}% correct to complete the lesson.`}
        </p>
        <button
          type="button"
          onClick={start}
          className="mt-5 rounded-xl bg-white px-8 py-3 text-lg font-bold text-purple-700 shadow transition-transform hover:scale-105"
        >
          {es ? "¡Jugar!" : "Play!"}
        </button>
      </div>
    );
  }

  if (phase === "done") {
    const percent = Math.round((correctCount / playable.length) * 100);
    const passed = percent >= passingScore;
    const medal = percent === 100 ? "🏆" : percent >= 80 ? "🥇" : percent >= passingScore ? "🥈" : "💪";
    return (
      <div className={`rounded-2xl p-6 text-center text-white shadow-lg ${passed ? "bg-gradient-to-br from-emerald-500 to-green-700" : "bg-gradient-to-br from-zinc-600 to-zinc-800"}`}>
        <p className="text-6xl">{medal}</p>
        <h2 className="mt-2 text-2xl font-extrabold">
          {passed ? (es ? "¡Lección superada!" : "Lesson passed!") : (es ? "Casi lo logras" : "Almost there")}
        </h2>
        <div className="mx-auto mt-4 grid max-w-md grid-cols-3 gap-2">
          <div className="rounded-xl bg-white/15 p-3">
            <Trophy className="mx-auto h-5 w-5" />
            <p className="mt-1 text-xl font-bold">{total}</p>
            <p className="text-xs opacity-80">{es ? "puntos" : "points"}</p>
          </div>
          <div className="rounded-xl bg-white/15 p-3">
            <CheckCircle2 className="mx-auto h-5 w-5" />
            <p className="mt-1 text-xl font-bold">{correctCount}/{playable.length}</p>
            <p className="text-xs opacity-80">{es ? "aciertos" : "correct"}</p>
          </div>
          <div className="rounded-xl bg-white/15 p-3">
            <Zap className="mx-auto h-5 w-5" />
            <p className="mt-1 text-xl font-bold">{percent}%</p>
            <p className="text-xs opacity-80">{es ? `mínimo ${passingScore}%` : `min ${passingScore}%`}</p>
          </div>
        </div>
        {!passed && (
          <p className="mt-3 text-sm opacity-90">
            {es ? "Repasa las explicaciones de arriba y vuelve a jugar." : "Review the explanations above and play again."}
          </p>
        )}
        <button
          type="button"
          onClick={start}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2 font-semibold text-zinc-800 hover:scale-105"
        >
          <RotateCcw className="h-4 w-4" />
          {es ? "Jugar otra vez" : "Play again"}
        </button>
      </div>
    );
  }

  const choices = choicesFor(question, locale);
  const last = answers[answers.length - 1];
  const percentLeft = (left / SECONDS) * 100;

  return (
    <div className="overflow-hidden rounded-2xl border border-purple-200 bg-white shadow-lg dark:border-purple-900 dark:bg-zinc-900">
      <div className="flex items-center justify-between bg-purple-700 px-4 py-2 text-sm text-white">
        <span className="font-semibold">
          {index + 1} / {playable.length}
        </span>
        <span className="flex items-center gap-3">
          {streak > 1 && (
            <span className="flex items-center gap-1 text-amber-300">
              <Flame className="h-4 w-4" /> {streak}
            </span>
          )}
          <span className="font-semibold">{total} pts</span>
        </span>
      </div>

      <div className="h-2 bg-purple-100 dark:bg-purple-950">
        <div
          className={`h-full transition-all duration-200 ${left <= 5 ? "bg-red-500" : "bg-purple-500"}`}
          style={{ width: `${phase === "question" ? percentLeft : 0}%` }}
        />
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <p className="text-lg font-bold text-zinc-900 dark:text-white">{question.question[locale]}</p>
          {phase === "question" && (
            <span className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-lg font-bold ${left <= 5 ? "bg-red-100 text-red-600" : "bg-purple-100 text-purple-700"}`}>
              <Timer className="h-4 w-4" />
              {left}
            </span>
          )}
        </div>

        <div className={`mt-4 grid gap-3 ${choices.length > 2 ? "sm:grid-cols-2" : "grid-cols-2"}`}>
          {choices.map((choice, position) => {
            const tile = question.type === "TRUE_FALSE" ? tiles[position === 0 ? 1 : 0] : tiles[position % tiles.length];
            const isAnswer = choice.id === question.correctAnswer;
            const revealed = phase === "reveal";
            const dim = revealed && !isAnswer;
            return (
              <button
                key={choice.id}
                type="button"
                disabled={revealed}
                onClick={() => reveal(choice.id)}
                className={`flex min-h-[64px] items-center gap-3 rounded-xl px-4 py-3 text-left font-semibold text-white shadow transition-all ${tile.bg} ${
                  dim ? "opacity-30" : ""
                } ${revealed && isAnswer ? "ring-4 ring-emerald-300" : ""} ${!revealed ? "hover:scale-[1.02]" : ""}`}
              >
                <span className="text-2xl">{tile.shape}</span>
                <span className="flex-1">{choice.label}</span>
                {revealed && isAnswer && <CheckCircle2 className="h-6 w-6" />}
                {revealed && picked === choice.id && !isAnswer && <XCircle className="h-6 w-6" />}
              </button>
            );
          })}
        </div>

        {phase === "reveal" && last && (
          <div className={`mt-4 rounded-xl p-4 ${last.correct ? "bg-emerald-50 dark:bg-emerald-950/30" : "bg-red-50 dark:bg-red-950/30"}`}>
            <p className={`text-lg font-bold ${last.correct ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"}`}>
              {last.correct
                ? `${es ? "¡Correcto!" : "Correct!"} +${last.points}`
                : picked == null
                ? es ? "⏰ ¡Se acabó el tiempo!" : "⏰ Time's up!"
                : es ? "Incorrecto" : "Incorrect"}
            </p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{question.explanation[locale]}</p>
            <button
              type="button"
              onClick={next}
              className="mt-3 rounded-lg bg-purple-600 px-5 py-2 font-semibold text-white hover:bg-purple-700"
            >
              {index + 1 >= playable.length ? (es ? "Ver resultados" : "See results") : (es ? "Siguiente" : "Next")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
