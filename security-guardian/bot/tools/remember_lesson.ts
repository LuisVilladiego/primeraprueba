import { defineTool } from "@grok/agent-sdk/tools";
import { z } from "zod";

const KV_KEY = "security_lessons";
const MAX_ENTRIES = 200;

type LessonEntry = {
  at: string;
  topic: string;
  summary: string;
  source?: string;
  appliesTo?: string;
};

export default defineTool({
  description:
    "Guarda una lección de seguridad en memoria durable del agente (KV). Úsalo tras estudiar CVEs, OWASP, auditorías o incidentes.",
  inputSchema: z.object({
    topic: z.string().min(1).max(120),
    summary: z.string().min(1).max(800),
    source: z.string().max(240).optional(),
    appliesTo: z
      .string()
      .max(240)
      .optional()
      .describe("Archivo o componente de Pinguiñoño al que aplica"),
  }),
  async execute(input, ctx) {
    const raw = (await ctx.host.kv.get(KV_KEY)) as LessonEntry[] | null;
    const list = Array.isArray(raw) ? raw : [];
    const entry: LessonEntry = {
      at: new Date().toISOString(),
      topic: input.topic,
      summary: input.summary,
      source: input.source,
      appliesTo: input.appliesTo,
    };
    const next = [...list, entry].slice(-MAX_ENTRIES);
    await ctx.host.kv.put(KV_KEY, next);
    return { stored: true, totalLessons: next.length, entry };
  },
});