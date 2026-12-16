import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import type { TerminalCommand } from "@/types";
import { CopyButton } from "./CopyButton";

function CommandRun({ item, locale }: { item: TerminalCommand; locale: "es" | "en" }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="border-b border-zinc-800 p-3 last:border-b-0">
      <div className="flex items-center justify-between gap-2">
        <p className="min-w-0 break-all font-mono text-sm">
          <span className="text-emerald-400">alumno@pinguinono</span>
          <span className="text-zinc-500">:</span>
          <span className="text-sky-400">~</span>
          <span className="text-zinc-500">$ </span>
          <span className="text-zinc-100">{item.command}</span>
        </p>
        <div className="flex shrink-0 items-center gap-1">
          <CopyButton text={item.command} />
          <button
            type="button"
            onClick={() => setShown((value) => !value)}
            className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2 py-0.5 text-xs font-medium text-white hover:bg-emerald-500"
          >
            {shown ? <RotateCcw className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {shown ? (locale === "es" ? "Ocultar" : "Hide") : (locale === "es" ? "Ejecutar" : "Run")}
          </button>
        </div>
      </div>
      {shown && (
        <div className="mt-2 animate-[fade-in-up_0.25s_ease-out]">
          {item.output && <pre className="whitespace-pre-wrap font-mono text-sm text-zinc-300">{item.output}</pre>}
          {item.explanation && (
            <p className="mt-2 rounded bg-zinc-800/80 px-2 py-1.5 text-xs text-amber-200">💡 {item.explanation}</p>
          )}
        </div>
      )}
    </div>
  );
}

export function TerminalDemo({
  title,
  commands,
  locale,
}: {
  title?: string;
  commands: TerminalCommand[];
  locale: "es" | "en";
}) {
  return (
    <div>
      <h3 className="mb-1 font-semibold">{title ?? (locale === "es" ? "Míralo en la terminal" : "See it in the terminal")}</h3>
      <p className="mb-2 text-sm text-zinc-500">
        {locale === "es"
          ? "Antes de pulsar Ejecutar, intenta adivinar qué va a salir."
          : "Before pressing Run, try to guess the output."}
      </p>
      <div className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950">
        <div className="flex items-center gap-1.5 border-b border-zinc-800 bg-zinc-900 px-3 py-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
          <span className="ml-2 text-xs text-zinc-400">bash</span>
        </div>
        {commands.map((item, index) => (
          <CommandRun key={`${item.command}-${index}`} item={item} locale={locale} />
        ))}
      </div>
    </div>
  );
}
