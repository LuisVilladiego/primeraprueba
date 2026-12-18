import { useState } from "react";
import { CheckCircle2, Loader2, Wrench } from "lucide-react";
import type { PooChallenge } from "@/content/pooChallenges";
import { Button } from "@/components/ui/Button";

interface PyodideRunner {
  runPython(code: string): unknown;
}

const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";

let loading: Promise<PyodideRunner> | null = null;

function pythonRunner(): Promise<PyodideRunner> {
  if (loading) return loading;
  const created = new Promise<PyodideRunner>((resolve, reject) => {
    const page = window as Window & { loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideRunner> };
    const start = () => {
      if (!page.loadPyodide) {
        reject(new Error("loadPyodide"));
        return;
      }
      resolve(page.loadPyodide({ indexURL: PYODIDE }));
    };
    if (page.loadPyodide) {
      start();
      return;
    }
    const script = document.createElement("script");
    script.src = `${PYODIDE}pyodide.js`;
    script.onload = start;
    script.onerror = () => reject(new Error("pyodide"));
    document.head.appendChild(script);
  });
  const tracked = created.then(
    (value): PyodideRunner => value,
    (error: unknown): PyodideRunner => {
      loading = null;
      throw error;
    },
  );
  loading = tracked;
  return tracked;
}

function blocked(code: string): string | null {
  if (code.length > 4000) return "El programa es demasiado largo para esta práctica.";
  if (/\b(import|exec|eval|open|__import__|while\s+True)\b/.test(code)) {
    return "Esta práctica no usa import, exec, eval, open ni un while True.";
  }
  return null;
}

function readable(error: unknown, es: boolean): { compiles: boolean; text: string } {
  const raw = error instanceof Error ? error.message : String(error);
  const lines = raw.split("\n").map((item) => item.trim()).filter(Boolean);
  const line = lines[lines.length - 1] ?? raw;
  const syntax = /SyntaxError|IndentationError|TabError/.test(raw);
  if (syntax) {
    return {
      compiles: false,
      text: es ? `No compila. ${line}` : `It does not compile. ${line}`,
    };
  }
  return {
    compiles: true,
    text: es ? `Compila, pero la prueba no pasa. ${line}` : `It compiles, but the test does not pass. ${line}`,
  };
}

export function CodeRepair({
  challenge,
  locale,
  onPassed,
}: {
  challenge: PooChallenge;
  locale: "es" | "en";
  onPassed: (passed: boolean) => void;
}) {
  const es = locale === "es";
  const [code, setCode] = useState(challenge.starter);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  const check = async () => {
    const refusal = blocked(code);
    if (refusal) {
      setOk(false);
      onPassed(false);
      setMessage(es ? refusal : "This practice does not use import, exec, eval, open, or while True.");
      return;
    }
    setBusy(true);
    setMessage(es ? "Cargando Python en el navegador…" : "Loading Python in the browser…");
    try {
      const py = await pythonRunner();
      py.runPython(`${code}\n${challenge.tests}`);
      setOk(true);
      onPassed(true);
      setMessage(es ? "Compila y la prueba pasa." : "It compiles and the test passes.");
    } catch (error) {
      const result = readable(error, es);
      setOk(false);
      onPassed(false);
      setMessage(result.text);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="mt-8 rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900 dark:bg-indigo-950/20">
      <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300">
        <Wrench className="h-4 w-4" />
        <p className="text-xs font-semibold uppercase tracking-wide">
          {es ? "Corrige el algoritmo" : "Fix the algorithm"}
        </p>
      </div>
      <h3 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">
        {challenge.title[locale]}
      </h3>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{challenge.prompt[locale]}</p>
      <textarea
        value={code}
        spellCheck={false}
        aria-label={es ? "Código de la práctica" : "Practice code"}
        onChange={(event) => {
          setCode(event.target.value);
          if (ok) {
            setOk(false);
            onPassed(false);
            setMessage(null);
          }
        }}
        className="mt-3 h-72 w-full resize-y rounded-lg border border-zinc-300 bg-zinc-950 p-3 font-mono text-sm leading-6 text-emerald-200 outline-none focus:border-indigo-500 dark:border-zinc-700"
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button variant="primary" onClick={() => void check()} disabled={busy}>
          {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle2 className="mr-2 h-4 w-4" />}
          {es ? "Comprobar si compila" : "Check whether it compiles"}
        </Button>
        {ok && <span className="text-sm font-medium text-green-700 dark:text-green-400">{message}</span>}
      </div>
      {message && !ok && (
        <p className="mt-3 rounded-lg bg-white p-3 text-sm text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">{message}</p>
      )}
    </section>
  );
}
