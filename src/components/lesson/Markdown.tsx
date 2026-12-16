import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { CopyButton } from "./CopyButton";

const components: Components = {
  h1: ({ children }) => <h3 className="mt-4 mb-2 text-lg font-semibold">{children}</h3>,
  h2: ({ children }) => <h3 className="mt-4 mb-2 text-lg font-semibold">{children}</h3>,
  h3: ({ children }) => <h4 className="mt-3 mb-1 font-semibold">{children}</h4>,
  p: ({ children }) => <p className="my-2 leading-relaxed">{children}</p>,
  ul: ({ children }) => <ul className="my-2 list-disc space-y-1 pl-6">{children}</ul>,
  ol: ({ children }) => <ol className="my-2 list-decimal space-y-1 pl-6">{children}</ol>,
  strong: ({ children }) => <strong className="font-semibold text-zinc-900 dark:text-white">{children}</strong>,
  a: ({ children, href }) => (
    <a href={href} className="text-blue-600 underline dark:text-blue-400" target="_blank" rel="noreferrer">
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="my-3 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-700">
      <table className="w-full text-left text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-zinc-100 dark:bg-zinc-800">{children}</thead>,
  th: ({ children }) => <th className="px-3 py-2 font-semibold">{children}</th>,
  td: ({ children }) => <td className="border-t border-zinc-200 px-3 py-2 dark:border-zinc-700">{children}</td>,
  blockquote: ({ children }) => (
    <blockquote className="my-3 border-l-4 border-blue-400 pl-3 italic text-zinc-600 dark:text-zinc-400">{children}</blockquote>
  ),
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children }) => {
    const text = String(children).replace(/\n$/, "");
    const isBlock = Boolean(className) || text.includes("\n");
    if (!isBlock) {
      return (
        <code className="rounded bg-zinc-200/70 px-1.5 py-0.5 font-mono text-[0.9em] text-pink-700 dark:bg-zinc-700/70 dark:text-pink-300">
          {children}
        </code>
      );
    }
    return <CodeWindow code={text} />;
  },
};

export function CodeWindow({ code, title }: { code: string; title?: string }) {
  return (
    <div className="my-3 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 text-sm">
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-3 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
          {title && <span className="ml-2 text-xs text-zinc-400">{title}</span>}
        </div>
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto p-3 font-mono leading-relaxed text-green-300">{code}</pre>
    </div>
  );
}

export function Markdown({ text }: { text: string }) {
  return (
    <div className="text-zinc-700 dark:text-zinc-300">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {text}
      </ReactMarkdown>
    </div>
  );
}
