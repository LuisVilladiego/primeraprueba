import { ArrowDown, ArrowRight } from "lucide-react";
import type { DiagramData, DiagramNode } from "@/types";

function TreeNodes({ nodes }: { nodes: DiagramNode[] }) {
  return (
    <ul className="mt-2 space-y-2">
      {nodes.map((node) => (
        <li key={node.id} className="rounded-lg border border-indigo-100 bg-white px-3 py-2 dark:border-indigo-900 dark:bg-zinc-900/60">
          <p className="font-medium">
            {node.icon && <span className="mr-1.5">{node.icon}</span>}
            {node.label}
          </p>
          {node.description && <p className="text-sm text-zinc-600 dark:text-zinc-400">{node.description}</p>}
          {node.children && node.children.length > 0 && (
            <div className="ml-4 mt-2 border-l-2 border-indigo-200 pl-3 dark:border-indigo-800">
              <TreeNodes nodes={node.children} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

const palette = [
  "from-sky-500 to-blue-600",
  "from-violet-500 to-purple-600",
  "from-emerald-500 to-green-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
  "from-cyan-500 to-teal-600",
];

function NodeCard({ node, index }: { node: DiagramNode; index: number }) {
  return (
    <div className="flex h-full min-w-0 flex-1 flex-col items-center rounded-xl border border-zinc-200 bg-white p-3 text-center shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className={`mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${palette[index % palette.length]} text-xl text-white shadow`}>
        {node.icon ?? index + 1}
      </div>
      <p className="text-sm font-semibold text-zinc-900 dark:text-white">{node.label}</p>
      {node.description && <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{node.description}</p>}
    </div>
  );
}

export function DiagramView({ title, data }: { title?: string; data: DiagramData }) {
  const hasChildren = data.nodes.some((node) => node.children && node.children.length > 0);

  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-800 dark:bg-indigo-950/20">
      {title && <h3 className="mb-3 font-semibold text-indigo-900 dark:text-indigo-200">{title}</h3>}
      {hasChildren || data.type === "tree" || data.type === "timeline" ? (
        <TreeNodes nodes={data.nodes} />
      ) : data.type === "comparison" ? (
        <div className={`grid gap-3 ${data.nodes.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {data.nodes.map((node, index) => (
            <NodeCard key={node.id} node={node} index={index} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-stretch">
          {data.nodes.map((node, index) => (
            <div key={node.id} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
              <NodeCard node={node} index={index} />
              {index < data.nodes.length - 1 && (
                <>
                  <ArrowRight className="hidden h-5 w-5 shrink-0 text-indigo-400 md:block" />
                  <ArrowDown className="h-5 w-5 shrink-0 text-indigo-400 md:hidden" />
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
