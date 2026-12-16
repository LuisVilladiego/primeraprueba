import { defineTool } from "@grok/agent-sdk/tools";
import { z } from "zod";

const KV_KEY = "security_lessons";

export default defineTool({
  description: "Lee las lecciones de seguridad guardadas (memoria KV) para no repetir trabajo y aplicar lo aprendido.",
  inputSchema: z.object({
    limit: z.number().int().min(1).max(50).default(15),
  }),
  async execute({ limit }, ctx) {
    const raw = (await ctx.host.kv.get(KV_KEY)) as unknown;
    const list = Array.isArray(raw) ? raw : [];
    return {
      lessons: list.slice(-limit),
      total: list.length,
    };
  },
});