import {
  defaultGitHubAuth,
  defaultGitHubPullRequestDispatch,
  githubChannel,
} from "@grok/agent-sdk/channels/github";
import { REPOS, watches } from "../lib/repos.js";

const MAX_DIFF_CHARS = 150_000;

export default githubChannel({
  botName: "security-guardian",
  cursorAccount: { repos: REPOS, permissions: "pr-write" },
  deliverReplies: false,
  onComment: () => null,
  onIssue: (ctx, issue) => {
    if (!watches(ctx.repository.fullName)) return null;
    if (issue.action !== "opened" && issue.action !== "reopened" && issue.action !== "labeled") {
      return null;
    }
    const blob = `${issue.title}\n${issue.body ?? ""}`.toLowerCase();
    const security =
      blob.includes("security") ||
      blob.includes("seguridad") ||
      blob.includes("cve-") ||
      blob.includes("vulnerab");
    if (!security && issue.action !== "labeled") return null;
    return {
      auth: defaultGitHubAuth(ctx),
      context: [
        "Issue de seguridad. Revisa el cuerpo y comentarios, aplica la skill pinguinono-audit si toca la app, y propón fix con PR si corresponde.",
      ],
    };
  },
  onPullRequest: (ctx, pr) => {
    if (!watches(ctx.repository.fullName) || pr.draft) return null;
    const dispatch = defaultGitHubPullRequestDispatch(ctx, pr);
    if (dispatch === null) return null;
    return {
      auth: dispatch.auth,
      context: [
        "Revisa el diff con foco en Pinguiñoño (Tauri, terminal simulada, React, almacenamiento local).",
        "Lee pr/diff.patch.",
      ],
      async workspaceFiles() {
        const octokit = await ctx.github.getOctokit();
        const pull = {
          owner: ctx.repository.owner,
          repo: ctx.repository.name,
          pull_number: pr.number,
        };
        const [meta, diff] = await Promise.all([
          octokit.rest.pulls.get(pull),
          octokit.rest.pulls.get({ ...pull, mediaType: { format: "diff" } }),
        ]);
        const text = typeof diff.data === "string" ? diff.data : "";
        return {
          "pr/diff.patch":
            text.length > MAX_DIFF_CHARS
              ? `${text.slice(0, MAX_DIFF_CHARS)}\n…[truncated]\n`
              : text,
          "pr/head.sha": meta.data.head.sha,
        };
      },
    };
  },
});